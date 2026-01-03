import { Suspense } from "react";
import { getAllProducts } from "@/lib/products/products-select";
import SectionHeader from "@/components/ui/common/sectionHeader";
import ProductFilters from "@/components/products/product-filters";
import { Compass } from "lucide-react";

export const dynamic = 'force-dynamic';

function ProductsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <div className="h-10 flex-1 animate-pulse bg-muted rounded" />
        <div className="h-10 w-45 animate-pulse bg-muted rounded" />
      </div>
      <div className="grid-wrapper">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="h-64 animate-pulse bg-muted rounded-lg" />
        ))}
      </div>
    </div>
  );
}

async function ProductsList() {
  const products = await getAllProducts();

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground text-lg">No products found. Be the first to submit one!</p>
      </div>
    );
  }

  return <ProductFilters products={products} />;
}

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="wrapper py-12">
        <SectionHeader 
          title="Explore All Products"
          icon={Compass}
          description="Discover amazing projects built by the community"
        />
        
        <Suspense fallback={<ProductsSkeleton />}>
          <ProductsList />
        </Suspense>
      </div>
    </div>
  );
}
