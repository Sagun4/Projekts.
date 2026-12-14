import { notFound } from "next/navigation";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { getOrganizationApprovedProducts } from "@/lib/products/organization-products";
import ProductCard from "@/components/products/product-card";
import SectionHeader from "@/components/ui/common/sectionHeader";
import { Building2, Globe, ThumbsUp } from "lucide-react";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

function ProductsSkeleton() {
  return (
    <div className="grid-wrapper">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-80 animate-pulse bg-muted rounded-2xl" />
      ))}
    </div>
  );
}

async function OrganizationProducts({ orgId }: { orgId: string }) {
  const products = await getOrganizationApprovedProducts(orgId);

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 text-center py-20 px-4">
        <p className="text-muted-foreground text-base mb-4">
          No approved websites have been showcased by this organization yet.
        </p>
        <Button asChild className="rounded-full">
          <Link href="/share">Submit a Website</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid-wrapper">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default async function OrganizationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: orgId } = await params;
  const { userId } = await auth();

  let organization;
  try {
    const client = await clerkClient();
    organization = await client.organizations.getOrganization({
      organizationId: orgId,
    });
  } catch (error) {
    console.error("Error fetching organization:", error);
    notFound();
  }

  if (!organization) {
    notFound();
  }

  let isMember = false;
  if (userId) {
    try {
      const client = await clerkClient();
      const memberships =
        await client.organizations.getOrganizationMembershipList({
          organizationId: orgId,
        });
      isMember = memberships.data.some(
        (m) => m.publicUserData?.userId === userId
      );
    } catch (error) {
      console.error("Error checking membership:", error);
    }
  }

  const orgProducts = await getOrganizationApprovedProducts(orgId);
  const totalVotes = orgProducts.reduce(
    (sum, item) => sum + Math.max(0, item.voteCount),
    0
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/70 bg-surface-elevated/40 py-10 sm:py-12">
        <div className="wrapper">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              {organization.imageUrl ? (
                <Image
                  src={organization.imageUrl}
                  alt={organization.name}
                  width={64}
                  height={64}
                  className="size-16 rounded-2xl object-cover border border-border"
                />
              ) : (
                <div className="size-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Building2 className="size-8 text-primary" />
                </div>
              )}
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {organization.name}
                </h1>
                {isMember && (
                  <span className="inline-block mt-1 rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs font-medium text-primary">
                    Organization Member
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl border border-border bg-surface-elevated px-4 py-2.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Globe className="size-3.5" />
                  Websites
                </div>
                <div className="font-mono tabular-nums text-xl font-bold">
                  {orgProducts.length}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-surface-elevated px-4 py-2.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ThumbsUp className="size-3.5 text-upvote" />
                  Total Votes
                </div>
                <div className="font-mono tabular-nums text-xl font-bold">
                  {totalVotes}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrapper py-10 space-y-8">
        <SectionHeader
          eyebrow="Showcase"
          title="Organization Websites"
          icon={Building2}
          description={`Approved websites submitted by ${organization.name}`}
        />

        <Suspense fallback={<ProductsSkeleton />}>
          <OrganizationProducts orgId={orgId} />
        </Suspense>
      </div>
    </div>
  );
}
