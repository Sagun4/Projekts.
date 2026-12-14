import { db } from "@/db";
import { products, votes } from "@/db/schema";
import { and, desc, eq, ne } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import type { SiteStats } from "@/lib/types";

// Helper to safely get user ID (handles prerender errors)
export async function getUserIdSafe(): Promise<string | null> {
  try {
    const { userId } = await auth();
    return userId;
  } catch (error: unknown) {
    // Silently handle prerender errors - expected during build
    const message = error instanceof Error ? error.message : "";
    if (!message.includes("prerendering") && !message.includes("Clerk")) {
      console.error("Error getting auth:", error);
    }
    return null;
  }
}

// Helper to add user votes to products
export async function addUserVotes<T extends { id: number }>(
  productsList: T[],
  userId: string | null
): Promise<(T & { userVote: string | null })[]> {
  if (!userId || productsList.length === 0) {
    return productsList.map((p) => ({ ...p, userVote: null }));
  }

  const userVotes = await db
    .select()
    .from(votes)
    .where(eq(votes.userId, userId));

  const voteMap = new Map(userVotes.map((v) => [v.productId, v.voteType]));
  return productsList.map((p) => ({
    ...p,
    userVote: voteMap.get(p.id) || null,
  }));
}

export async function getFeaturedProducts(limit: number = 6) {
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

export async function getRecentlyLaunchedProducts(limit: number = 6) {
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

export async function getSiteStats(): Promise<SiteStats> {
  try {
    const approvedProducts = await db
      .select({
        voteCount: products.voteCount,
        tags: products.tags,
      })
      .from(products)
      .where(eq(products.status, "approved"));

    const tagCounts = new Map<string, number>();
    let totalVotes = 0;

    for (const item of approvedProducts) {
      totalVotes += Math.max(0, item.voteCount);
      if (Array.isArray(item.tags)) {
        for (const rawTag of item.tags) {
          const tag = rawTag.trim();
          if (tag) {
            tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
          }
        }
      }
    }

    const topTags = Array.from(tagCounts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
      .slice(0, 8);

    return {
      totalWebsites: approvedProducts.length,
      totalVotes,
      totalCategories: tagCounts.size,
      topTags,
    };
  } catch (error) {
    console.error("Error fetching site stats:", error);
    return {
      totalWebsites: 0,
      totalVotes: 0,
      totalCategories: 0,
      topTags: [],
    };
  }
}

export async function getRelatedProducts(
  currentProductId: number,
  tags: string[] | null,
  limit: number = 3
) {
  try {
    const userId = await getUserIdSafe();

    const candidates = await db
      .select()
      .from(products)
      .where(
        and(eq(products.status, "approved"), ne(products.id, currentProductId))
      )
      .orderBy(desc(products.voteCount));

    const targetTags = new Set(
      (tags ?? []).map((t) => t.trim().toLowerCase()).filter(Boolean)
    );

    const scored = candidates.map((item) => {
      const itemTags = (item.tags ?? []).map((t) => t.trim().toLowerCase());
      const sharedCount = itemTags.filter((t) => targetTags.has(t)).length;
      return { item, sharedCount };
    });

    scored.sort(
      (a, b) =>
        b.sharedCount - a.sharedCount || b.item.voteCount - a.item.voteCount
    );

    const selected = scored.slice(0, limit).map((s) => s.item);
    return addUserVotes(selected, userId);
  } catch (error) {
    console.error("Error fetching related products:", error);
    return [];
  }
}
