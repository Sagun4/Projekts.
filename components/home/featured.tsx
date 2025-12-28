import { Card } from "@/components/ui/card";
import SectionHeader from "../ui/common/sectionHeader";
import { Button } from "@/components/ui/button";
import { CornerRightUpIcon, StarIcon, Tags } from "lucide-react";
import Link from "next/link";
import ProductCard from "../products/product-card";
 
const FeaturedProducts = [
    {
        id: 1,
        name: "Bombolatte",
        description: "This is the first featured product.",
        tags: ["New", "Popular"],
        votes: 120,
        isfeatured: true
    },
    {
        id: 2,
        name: "Product Two",
        description: "This is the second featured product.",
        tags: ["Featured"],
        votes: 95,
        isfeatured: false
    }
]
export default function Featured() {
    return (
        <section className="py-20 bg-muted/dark">
            <div className="wrapper">
                <div className="flex items-center 
                justify-between mb-8 " >
                   <h1><SectionHeader title="Featured Products" icon={StarIcon} description="Check out our featured products" /></h1>
                   <Button asChild variant={"outline"} className="m-4"><Link href="/explore">See All <CornerRightUpIcon /></Link></Button>
                </div>
                <div className="grid-wrapper">
                    {FeaturedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                  ))}
                </div>
               </div>
        </section>
    );
}