import { Card } from "@/components/ui/card";
import Link  from "next/link";
import { ArrowUp } from "lucide-react";

interface Product{
    id: number;
    name: string;
    slug: string;
    tagline?: string | null;
    description?: string | null;
    tags?: string[] | null;
    voteCount: number;
    userVote?: string | null;
}
export default function ProductCard({ product }: { product: Product }) {
    return (
       <Link href={`/products/${product.slug}`}>
        <Card className="group relative overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer h-full border-border/80 hover:border-primary/50">
            {/* Gradient background effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="relative p-6 flex flex-col h-full gap-4">
                {/* Header section with name and vote count */}
                <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                        <h2 className="text-lg font-bold mb-1 line-clamp-2 group-hover:text-primary transition-colors duration-200">{product.name}</h2>
                        {product.tagline && (
                            <p className="text-xs text-muted-foreground line-clamp-1">{product.tagline}</p>
                        )}
                    </div>
                    <div className="flex flex-col items-center gap-0.5 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-2 shrink-0 min-w-fit">
                        <ArrowUp className="h-4 w-4 text-primary" />
                        <span className="font-bold text-sm text-primary">{product.voteCount}</span>
                    </div>
                </div>
                
                {/* Description */}
                {product.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2 flex-shrink-0">{product.description}</p>
                )}
                
                {/* Tags section */}
                {product.tags && product.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-2">
                        {product.tags.slice(0, 3).map((tag, index) => (
                            <span key={index} className="bg-secondary/80 hover:bg-secondary text-secondary-foreground text-xs font-medium px-2 py-1 rounded-md transition-colors duration-200">{tag}</span>
                        ))}
                        {product.tags.length > 3 && (
                            <span className="text-xs text-muted-foreground px-2 py-1">+{product.tags.length - 3}</span>
                        )}
                    </div>
                )}
            </div>
        </Card>
         </Link>
    );
}