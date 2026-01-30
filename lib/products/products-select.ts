import { db } from "@/db";
import { products, votes } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

// Helper to safely get user ID (handles prerender errors)
async function getUserIdSafe(): Promise<string | null> {
  try {
    const { userId } = await auth();
    return userId;
  } catch (error: unknown) {
    // Silently handle prerender errors - expected during build
    const message = error instanceof Error ? error.message : '';
    if (!message.includes("prerendering") && !message.includes("Clerk")) {
      console.error("Error getting auth:", error);
    }
    return null;
  }
}

// Helper to add user votes to products
async function addUserVotes<T extends { id: number }>(
  productsList: T[],
  userId: string | null
): Promise<(T & { userVote: string | null })[]> {
  if (!userId) {
    return productsList.map(p => ({ ...p, userVote: null }));
  }

  const userVotes = await db
    .select()
    .from(votes)
    .where(eq(votes.userId, userId));

  const voteMap = new Map(userVotes.map(v => [v.productId, v.voteType]));
  return productsList.map(p => ({ ...p, userVote: voteMap.get(p.id) || null }));
}

export async function getFeaturedProducts(limit: number = 8) {
  try {
    const userId = await getUserIdSafe();
    
    const featuredProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.voteCount))
      .limit(limit);

    return addUserVotes(featuredProducts, userId);
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getAllProducts() {
  try {
    const userId = await getUserIdSafe();
    
    const allProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.voteCount));

    return addUserVotes(allProducts, userId);
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getRecentlyLaunchedProducts(limit: number = 8) {
  try {
    const userId = await getUserIdSafe();
    
    const recentProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.createdAt))
      .limit(limit);

    return addUserVotes(recentProducts, userId);
  } catch (error) {
    console.error("Error fetching recently launched products:", error);
    return [];
  }
}