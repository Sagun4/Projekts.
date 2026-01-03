"use server";

import { db } from "@/db";
import { products, votes } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { productSchema, type ProductFormData } from "./product-validation";
import { eq, desc, and, sql } from "drizzle-orm";

export async function submitProduct(data: ProductFormData) {
  try {
    // Get authenticated user and organization
    const { userId, orgId, orgRole } = await auth();
    
    if (!userId) {
      return {
        success: false,
        error: "You must be signed in to submit a product",
      };
    }

    // Validate data with Zod
    const validationResult = productSchema.safeParse(data);
    
    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      const firstError = Object.values(errors)[0]?.[0];
      return {
        success: false,
        error: firstError || "Invalid form data",
        fieldErrors: errors,
      };
    }

    const validatedData = validationResult.data;

    // Insert product into database
    await db.insert(products).values({
      name: validatedData.name,
      slug: validatedData.slug,
      tagline: validatedData.tagline,
      description: validatedData.description || null,
      websiteUrl: validatedData.websiteUrl,
      tags: validatedData.tags && validatedData.tags.length > 0 ? validatedData.tags : null,
      userId: userId,
      organizationId: orgId || null,
      status: "pending",
      submittedBy: "user", // You can enhance this with user's name from Clerk
    });

    // Revalidate relevant pages
    revalidatePath("/");
    revalidatePath("/share");
    if (orgId) {
      revalidatePath(`/organization/${orgId}`);
    }

    return {
      success: true,
      message: "Product submitted successfully! It will be reviewed shortly.",
    };
  } catch (error: any) {
    console.error("Error submitting product:", error);
    
    // Check for unique constraint violation (duplicate slug)
    if (error?.code === "23505" && error?.constraint === "products_slug_idx") {
      return {
        success: false,
        error: "This slug is already taken. Please choose a different one.",
      };
    }

    return {
      success: false,
      error: "An error occurred while submitting your product. Please try again.",
    };
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const result = await db.query.products.findFirst({
      where: eq(products.slug, slug),
    });

    return result;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function getUserProducts(userId: string) {
  try {
    const result = await db.query.products.findMany({
      where: eq(products.userId, userId),
      orderBy: [desc(products.createdAt)],
    });

    return result;
  } catch (error) {
    console.error("Error fetching user products:", error);
    return [];
  }
}

export async function getUserVote(productId: number) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return null;
    }

    const vote = await db.query.votes.findFirst({
      where: and(eq(votes.userId, userId), eq(votes.productId, productId)),
    });

    return vote?.voteType || null;
  } catch (error) {
    console.error("Error fetching user vote:", error);
    return null;
  }
}

export async function upvoteProduct(productId: number) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return {
        success: false,
        error: "You must be signed in to vote",
      };
    }

    // Check if user already voted
    const existingVote = await db.query.votes.findFirst({
      where: and(eq(votes.userId, userId), eq(votes.productId, productId)),
    });

    // Get current product
    const product = await db.query.products.findFirst({
      where: eq(products.id, productId),
    });

    if (!product) {
      return {
        success: false,
        error: "Product not found",
      };
    }

    let newVoteCount = product.voteCount;

    if (existingVote) {
      if (existingVote.voteType === 'up') {
        // Remove upvote
        await db.delete(votes).where(
          and(eq(votes.userId, userId), eq(votes.productId, productId))
        );
        newVoteCount = product.voteCount - 1;
      } else {
        // Change from downvote to upvote
        await db
          .update(votes)
          .set({ voteType: 'up' })
          .where(and(eq(votes.userId, userId), eq(votes.productId, productId)));
        newVoteCount = product.voteCount + 2;
      }
    } else {
      // New upvote
      await db.insert(votes).values({
        userId,
        productId,
        voteType: 'up',
      });
      newVoteCount = product.voteCount + 1;
    }

    // Update product vote count
    await db
      .update(products)
      .set({ voteCount: newVoteCount })
      .where(eq(products.id, productId));

    revalidatePath(`/products/${product.slug}`);
    revalidatePath("/");

    return {
      success: true,
      newVoteCount,
      userVote: existingVote?.voteType === 'up' ? null : 'up',
    };
  } catch (error) {
    console.error("Error upvoting product:", error);
    return {
      success: false,
      error: "An error occurred while voting",
    };
  }
}

export async function downvoteProduct(productId: number) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return {
        success: false,
        error: "You must be signed in to vote",
      };
    }

    // Check if user already voted
    const existingVote = await db.query.votes.findFirst({
      where: and(eq(votes.userId, userId), eq(votes.productId, productId)),
    });

    // Get current product
    const product = await db.query.products.findFirst({
      where: eq(products.id, productId),
    });

    if (!product) {
      return {
        success: false,
        error: "Product not found",
      };
    }

    let newVoteCount = product.voteCount;

    if (existingVote) {
      if (existingVote.voteType === 'down') {
        // Remove downvote
        await db.delete(votes).where(
          and(eq(votes.userId, userId), eq(votes.productId, productId))
        );
        newVoteCount = product.voteCount + 1;
      } else {
        // Change from upvote to downvote
        await db
          .update(votes)
          .set({ voteType: 'down' })
          .where(and(eq(votes.userId, userId), eq(votes.productId, productId)));
        newVoteCount = product.voteCount - 2;
      }
    } else {
      // New downvote
      await db.insert(votes).values({
        userId,
        productId,
        voteType: 'down',
      });
      newVoteCount = product.voteCount - 1;
    }

    // Ensure vote count doesn't go below 0
    newVoteCount = Math.max(0, newVoteCount);

    // Update product vote count
    await db
      .update(products)
      .set({ voteCount: newVoteCount })
      .where(eq(products.id, productId));

    revalidatePath(`/products/${product.slug}`);
    revalidatePath("/");

    return {
      success: true,
      newVoteCount,
      userVote: existingVote?.voteType === 'down' ? null : 'down',
    };
  } catch (error) {
    console.error("Error downvoting product:", error);
    return {
      success: false,
      error: "An error occurred while voting",
    };
  }
}