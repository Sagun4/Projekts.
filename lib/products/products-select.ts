import { db } from "@/db";
import { products, votes } from "@/db/schema";
import { desc, eq, and } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export async function getFeaturedProducts(limit: number = 8) {
  try {
    const { userId } = await auth();
    const featuredProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.voteCount))
      .limit(limit);

    // If user is logged in, get their votes
    if (userId) {
      const userVotes = await db
        .select()
        .from(votes)
        .where(eq(votes.userId, userId));

      const voteMap = new Map(userVotes.map(v => [v.productId, v.voteType]));

      return featuredProducts.map(product => ({
        ...product,
        userVote: voteMap.get(product.id) || null,
      }));
    }

    return featuredProducts.map(product => ({ ...product, userVote: null }));
  } catch (error) {
    console.error("Error fetching featured products:", error);
    return [];
  }
}

export async function getAllProducts() {
  try {
    const { userId } = await auth();
    const allProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.voteCount));

    // If user is logged in, get their votes
    if (userId) {
      const userVotes = await db
        .select()
        .from(votes)
        .where(eq(votes.userId, userId));

      const voteMap = new Map(userVotes.map(v => [v.productId, v.voteType]));

      return allProducts.map(product => ({
        ...product,
        userVote: voteMap.get(product.id) || null,
      }));
    }

    return allProducts.map(product => ({ ...product, userVote: null }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getRecentlyLaunchedProducts(limit: number = 8) {
  try {
    const { userId } = await auth();
    const recentProducts = await db
      .select()
      .from(products)
      .where(eq(products.status, "approved"))
      .orderBy(desc(products.createdAt))
      .limit(limit);

    // If user is logged in, get their votes
    if (userId) {
      const userVotes = await db
        .select()
        .from(votes)
        .where(eq(votes.userId, userId));

      const voteMap = new Map(userVotes.map(v => [v.productId, v.voteType]));

      return recentProducts.map(product => ({
        ...product,
        userVote: voteMap.get(product.id) || null,
      }));
    }

    return recentProducts.map(product => ({ ...product, userVote: null }));
  } catch (error) {
    console.error("Error fetching recently launched products:", error);
    return [];
  }
}