import SectionHeader from "../ui/common/sectionHeader";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { getRecentlyLaunchedProducts } from "@/lib/products/products-select";

export default async function RecentlyAdded() {
  const recentProducts = await getRecentlyLaunchedProducts(6);

  return (
    <section className="py-16 sm:py-20 bg-surface-elevated/35">
      <div className="wrapper">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <SectionHeader
            eyebrow="Fresh Launches"
            title="Recently Added"
            icon={Sparkles}
            description="Newly approved websites ready for your upvotes and feedback"
          />
          <Button
            asChild
            variant="outline"
            className="rounded-full group self-start sm:self-auto"
          >
            <Link href="/explore?sort=newest" className="gap-1.5">
              See Newest
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Button>
        </div>

        {recentProducts.length > 0 ? (
          <div className="grid-wrapper">
            {recentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-16 px-4 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
              <Sparkles className="size-7" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">
              No Recent Launches
            </h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-md">
              No recently approved websites at the moment. Submit a website to
              kick things off!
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
