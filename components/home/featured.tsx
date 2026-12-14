import SectionHeader from "../ui/common/sectionHeader";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Flame } from "lucide-react";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { getFeaturedProducts } from "@/lib/products/products-select";

export default async function Featured() {
  const featuredProducts = await getFeaturedProducts(6);

  return (
    <section className="py-16 sm:py-20 border-b border-border/60">
      <div className="wrapper">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <SectionHeader
            eyebrow="Leaderboard"
            title="Top Ranked Websites"
            icon={Flame}
            description="Highest-voted creations curated and ranked by the community"
          />
          <Button
            asChild
            variant="outline"
            className="rounded-full group self-start sm:self-auto"
          >
            <Link href="/explore?sort=votes" className="gap-1.5">
              View Leaderboard
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Button>
        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid-wrapper">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                rank={index + 1}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-16 px-4 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
              <Flame className="size-7" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">
              No Ranked Websites Yet
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-md">
              There are no approved websites in the showcase right now. Be the
              first to submit yours!
            </p>
            <Button asChild className="rounded-full">
              <Link href="/share">Submit a Website</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
