import { db } from "@/db";
import { products } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function getFeaturedProducts(limit: number = 8) {
  try {
    const featuredProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.voteCount))
      .limit(limit);

    return featuredProducts;
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getAllProducts() {
  try {
    const allProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.voteCount));

    return allProducts;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}