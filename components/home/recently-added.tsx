import SectionHeader from "../ui/common/sectionHeader";
import { Button } from "@/components/ui/button";
import { CornerRightUpIcon } from "lucide-react";
import Link from "next/link";
import ProductCard from "../products/product-card";
import { RocketIcon} from "lucide-react";
const RecentlyAddedProducts = [
    {
        id: 3,
        name: "NewGadget",
        description: "This is a recently added product.",
        tags: ["Latest", "Trending"],
        votes: 45,
        isfeatured: false,
        slug: "new-gadget",
        voteCount: 45
    },
    {
        id: 4,
        name: "CoolWidget",
        description: "This is another recently added product.",
        tags: ["New Arrival"],
        votes: 30,
        isfeatured: false,
        slug: "cool-widget",
        voteCount: 30
    }
]
export default function () {
    return (
        <div>
            <section className="py-20 bg-muted/dark">
            <div className="wrapper">
                <div className="flex items-center 
                justify-between mb-8 " >
                   <h1><SectionHeader title="Recently Added Products" icon={RocketIcon} description="Check out our recently added products" /></h1>
                   <Button asChild variant={"outline"} className="m-4"><Link href="/explore">See All <CornerRightUpIcon /></Link></Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {RecentlyAddedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                  ))}
                </div>
               </div>
        </section>
        </div>
    );
}