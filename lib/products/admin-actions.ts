"use server";

import { db } from "@/db";
import { products } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";

export async function approveProduct(productId: number) {
  try {
    await requireAdmin();

    const [updated] = await db
      .update(products)
      .set({
        status: "approved",
        approvedAt: new Date(),
      })
      .where(eq(products.id, productId))
      .returning({ slug: products.slug, organizationId: products.organizationId });

    if (!updated) {
      return { success: false, error: "Product not found" };
    }

    revalidatePath("/admin");
    revalidatePath("/");
    revalidatePath("/explore");
    revalidatePath(`/products/${updated.slug}`);
    if (updated.organizationId) {
      revalidatePath(`/organization/${updated.organizationId}`);
    }

    return { success: true };
  } catch (error) {
    console.error("Error approving product:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to approve product",
    };
  }
}

export async function rejectProduct(productId: number) {
  try {
    await requireAdmin();

    const [updated] = await db
      .update(products)
      .set({ status: "rejected" })
      .where(eq(products.id, productId))
      .returning({ slug: products.slug, organizationId: products.organizationId });

    if (!updated) {
      return { success: false, error: "Product not found" };
    }

    revalidatePath("/admin");
    revalidatePath("/");
    revalidatePath("/explore");
    revalidatePath(`/products/${updated.slug}`);
    if (updated.organizationId) {
      revalidatePath(`/organization/${updated.organizationId}`);
    }

    return { success: true };
  } catch (error) {
    console.error("Error rejecting product:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to reject product",
    };
  }
}

export async function deleteProduct(productId: number) {
  try {
    await requireAdmin();

    const [deleted] = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning({ slug: products.slug, organizationId: products.organizationId });

    if (!deleted) {
      return { success: false, error: "Product not found" };
    }

    revalidatePath("/admin");
    revalidatePath("/");
    revalidatePath("/explore");
    revalidatePath(`/products/${deleted.slug}`);
    if (deleted.organizationId) {
      revalidatePath(`/organization/${deleted.organizationId}`);
    }

    return { success: true };
  } catch (error) {
    console.error("Error deleting product:", error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to delete product",
    };
  }
}

export async function getAllProductsAdmin() {
  try {
    await requireAdmin();

    const allProducts = await db
      .select()
      .from(products)
      .orderBy(desc(products.createdAt));

    return allProducts;
  } catch (error) {
    console.error("Error fetching products for admin:", error);
    throw error;
  }
}
