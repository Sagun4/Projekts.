import { Suspense } from "react";
import Link from "next/link";
import { getAllProducts } from "@/lib/products/products-select";
import SectionHeader from "@/components/ui/common/sectionHeader";
import ProductFilters from "@/components/products/product-filters";
import { Button } from "@/components/ui/button";
import { Compass, Plus } from "lucide-react";

export const dynamic = "force-dynamic";

function ProductsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-24 animate-pulse bg-muted rounded-2xl" />
      <div className="grid-wrapper">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-80 animate-pulse bg-muted rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

interface ExploreSearchParams {
  q?: string;
  tag?: string;
  sort?: string;
  view?: string;
}

async function ProductsList({
  searchParams,
}: {
  searchParams: ExploreSearchParams;
}) {
  const products = await getAllProducts();

  if (!products || products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/50 text-center py-20 px-4">
        <p className="text-muted-foreground text-lg mb-4">
          No websites found. Be the first to submit one!
        </p>
        <Button asChild className="rounded-full">
          <Link href="/share">Submit a Website</Link>
        </Button>
      </div>
    );
  }

  const validSorts = ["votes", "newest", "oldest", "name"] as const;
  const initialSort = validSorts.includes(
    searchParams.sort as (typeof validSorts)[number]
  )
    ? (searchParams.sort as (typeof validSorts)[number])
    : "votes";

  const initialView = searchParams.view === "list" ? "list" : "grid";

  return (
    <ProductFilters
      products={products}
      initialQuery={searchParams.q || ""}
      initialTag={searchParams.tag || ""}
      initialSort={initialSort}
      initialView={initialView}
    />
  );
}

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<ExploreSearchParams>;
}) {
  const resolvedParams = await searchParams;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/70 bg-surface-elevated/40 py-10 sm:py-12">
        <div className="wrapper flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Directory"
            title="Explore Websites"
            icon={Compass}
            description="Browse community-submitted sites, filter by tag, and vote on your favorites"
          />
          <Button asChild className="rounded-full self-start sm:self-auto">
            <Link href="/share" className="gap-1.5">
              <Plus className="size-4" />
              Submit Website
            </Link>
          </Button>
        </div>
      </div>

      <div className="wrapper py-8 sm:py-10">
        <Suspense fallback={<ProductsSkeleton />}>
          <ProductsList searchParams={resolvedParams} />
        </Suspense>
      </div>
    </div>
  );
}
