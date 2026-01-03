import SectionHeader from "../ui/common/sectionHeader";
import { Button } from "@/components/ui/button";
import { CornerRightUpIcon } from "lucide-react";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { RocketIcon} from "lucide-react";
import { getRecentlyLaunchedProducts } from "@/lib/products/products-select";

export default async function RecentlyAdded() {
    const recentProducts = await getRecentlyLaunchedProducts(6);

    return (
        <section className="py-20 bg-linear-to-b from-background to-muted/20">
            <div className="wrapper">
                <div className="flex items-center justify-between mb-8">
                   <h1><SectionHeader title="Recently Added" icon={RocketIcon} description="Fresh projects from innovative creators" /></h1>
                   <Button asChild variant="outline" className="m-4 group">
                       <Link href="/explore" className="gap-2">
                           See All 
                           <CornerRightUpIcon className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" />
                            <RocketIcon className="relative h-16 w-16 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">No Products Yet</h3>
                        <p className="text-muted-foreground mb-6 max-w-md">
                            There are no recently launched products at the moment. Check back soon for new additions!
                        </p>
                        <Button asChild>
                            <Link href="/submit">Submit a Product</Link>
                        </Button>
                    </div>
                )}
               </div>
        </section>
    );
}