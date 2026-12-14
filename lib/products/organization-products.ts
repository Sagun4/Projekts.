import { db } from "@/db";
import { products } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { addUserVotes, getUserIdSafe } from "./products-select";

export async function getOrganizationProducts(organizationId: string) {
  try {
    const orgProducts = await db
      .select()
      .from(products)
      .where(eq(products.organizationId, organizationId))
      .orderBy(desc(products.createdAt));

    return orgProducts;
  } catch (error) {
    console.error("Error fetching organization products:", error);
    return [];
  }
}

export async function getOrganizationApprovedProducts(organizationId: string) {
  try {
    const userId = await getUserIdSafe();

    const orgProducts = await db
      .select()
      .from(products)
      .where(
        and(
          eq(products.organizationId, organizationId),
          eq(products.status, "approved")
        )
      )
      .orderBy(desc(products.voteCount));

    return addUserVotes(orgProducts, userId);
  } catch (error) {
    console.error("Error fetching organization approved products:", error);
    return [];
  }
}
