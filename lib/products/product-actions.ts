"use server";

import { db } from "@/db";
import { products, votes } from "@/db/schema";
import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { productSchema, type ProductFormData } from "./product-validation";
import { eq, desc, and, sql } from "drizzle-orm";
import type { SubmitProductResponse, VoteResponse } from "@/lib/types";

export async function submitProduct(
  data: ProductFormData
): Promise<SubmitProductResponse> {
  try {
    // Get authenticated user and organization
    const { userId, orgId } = await auth();

    if (!userId) {
      return {
        success: false,
        error: "You must be signed in to submit a website",
      };
    }

    // Get user details for display name
    const user = await currentUser();
    const submittedByName =
      user?.firstName && user?.lastName
        ? `${user.firstName} ${user.lastName}`
        : user?.username ||
          user?.emailAddresses?.[0]?.emailAddress ||
          "Anonymous";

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

    // Check if slug already exists
    const existingProduct = await db.query.products.findFirst({
      where: eq(products.slug, validatedData.slug),
    });

    if (existingProduct) {
      return {
        success: false,
        error:
          "This slug is already taken. Please choose a different name or modify the slug to make it unique.",
      };
    }

    // Insert product into database
    await db.insert(products).values({
      name: validatedData.name,
      slug: validatedData.slug,
      tagline: validatedData.tagline,
      description: validatedData.description || null,
      websiteUrl: validatedData.websiteUrl,
      tags:
        validatedData.tags && validatedData.tags.length > 0
          ? validatedData.tags
          : null,
      userId: userId,
      organizationId: orgId || null,
      status: "pending",
      submittedBy: submittedByName,
    });

    // Revalidate relevant pages
    revalidatePath("/");
    revalidatePath("/explore");
    revalidatePath("/share");
    revalidatePath("/admin");
    if (orgId) {
      revalidatePath(`/organization/${orgId}`);
    }

    return {
      success: true,
      slug: validatedData.slug,
      message: "Website submitted successfully! It will be reviewed shortly.",
    };
  } catch (error: unknown) {
    console.error("[submitProduct] Error submitting product:", error);

    // Check for unique constraint violation (duplicate slug)
    const errorWithCode = error as { code?: string };
    if (errorWithCode?.code === "23505") {
      return {
        success: false,
        error:
          "This slug is already taken. Please choose a different name or modify the slug to make it unique.",
      };
    }

    return {
      success: false,
      error:
        "An error occurred while submitting your website. Please try again.",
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

async function castVote(
  productId: number,
  targetVote: "up" | "down"
): Promise<VoteResponse> {
  try {
    const { userId } = await auth();

    if (!userId) {
      return {
        success: false,
        error: "You must be signed in to vote",
      };
    }

    const existingVote = await db.query.votes.findFirst({
      where: and(eq(votes.userId, userId), eq(votes.productId, productId)),
    });

    const product = await db.query.products.findFirst({
      where: eq(products.id, productId),
    });

    if (!product) {
      return {
        success: false,
        error: "Website not found",
      };
    }

    let delta = 0;
    let nextUserVote: "up" | "down" | null = targetVote;

    if (existingVote) {
      if (existingVote.voteType === targetVote) {
        await db
          .delete(votes)
          .where(and(eq(votes.userId, userId), eq(votes.productId, productId)));
        delta = targetVote === "up" ? -1 : 1;
        nextUserVote = null;
      } else {
        await db
          .update(votes)
          .set({ voteType: targetVote })
          .where(and(eq(votes.userId, userId), eq(votes.productId, productId)));
        delta = targetVote === "up" ? 2 : -2;
      }
    } else {
      await db.insert(votes).values({
        userId,
        productId,
        voteType: targetVote,
      });
      delta = targetVote === "up" ? 1 : -1;
    }

    const [updated] = await db
      .update(products)
      .set({ voteCount: sql`${products.voteCount} + ${delta}` })
      .where(eq(products.id, productId))
      .returning({ voteCount: products.voteCount });

    revalidatePath(`/products/${product.slug}`);
    revalidatePath("/");
    revalidatePath("/explore");
    revalidatePath("/admin");
    if (product.organizationId) {
      revalidatePath(`/organization/${product.organizationId}`);
    }

    return {
      success: true,
      newVoteCount: updated?.voteCount ?? product.voteCount + delta,
      userVote: nextUserVote,
    };
  } catch (error) {
    console.error(`Error ${targetVote}voting product:`, error);
    return {
      success: false,
      error: "An error occurred while voting",
    };
  }
}

export async function upvoteProduct(productId: number): Promise<VoteResponse> {
  return castVote(productId, "up");
}

export async function downvoteProduct(productId: number): Promise<VoteResponse> {
  return castVote(productId, "down");
}
