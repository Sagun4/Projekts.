import { Card } from "@/components/ui/card";
import SectionHeader from "../ui/common/sectionHeader";
import { Button } from "@/components/ui/button";
import { CornerRightUpIcon, StarIcon } from "lucide-react";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { getFeaturedProducts } from "@/lib/products/products-select";

export default async function Featured() {
    const featuredProducts = await getFeaturedProducts(6);

    return (
        <section className="py-20 bg-muted/dark">
            <div className="wrapper">
                <div className="flex items-center 
                justify-between mb-8 " >
                   <h1><SectionHeader title="Featured Products" icon={StarIcon} description="Check out our featured products" /></h1>
                   <Button asChild variant={"outline"} className="m-4"><Link href="/explore">See All <CornerRightUpIcon /></Link></Button>
                </div>
                <div className="grid-wrapper">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                  ))}
                </div>
               </div>
        </section>
    );
}