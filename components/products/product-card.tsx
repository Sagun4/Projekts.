"use client";

import { Card } from "@/components/ui/card";
import Link  from "next/link";
import { ArrowUp, ArrowDown } from "lucide-react";
import { useState } from "react";

interface Product{
    id: number;
    name: string;
    slug: string;
    tagline?: string | null;
    description?: string | null;
    tags?: string[] | null;
    voteCount: number;
}
export default function ProductCard({ product }: { product: Product }) {
    const [votes, setVotes] = useState(product.voteCount);
    const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);

    const handleUpvote = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (userVote === 'up') {
            setVotes(votes - 1);
            setUserVote(null);
        } else if (userVote === 'down') {
            setVotes(votes + 2);
            setUserVote('up');
        } else {
            setVotes(votes + 1);
            setUserVote('up');
        }
    };

    const handleDownvote = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (userVote === 'down') {
            setVotes(votes + 1);
            setUserVote(null);
        } else if (userVote === 'up') {
            setVotes(votes - 2);
            setUserVote('down');
        } else {
            setVotes(votes - 1);
            setUserVote('down');
        }
    };

    return (
       <Link href={`/products/${product.slug}`}>
        
        <Card className="hover:bg-muted transition-colors duration-200 cursor-pointer">
            <div className="p-6 flex gap-4">
                <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
                    {product.tagline && (
                        <p className="text-sm text-muted-foreground mb-3">{product.tagline}</p>
                    )}
                   
                    {product.tags && product.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {product.tags.map((tag, index) => (
                                <span key={index} className="bg-secondary text-secondary-foreground text-sm font-medium px-2.5 py-0.5 rounded">{tag}</span>
                            ))}
                        </div>
                    )}
                    {product.description && (
                        <p className="text-muted-foreground mb-4">{product.description}</p>
                    )}
                </div>
                <div className="flex flex-col items-center gap-1 pt-1">
                    <button
                        onClick={handleUpvote}
                        className={`p-1 rounded hover:bg-accent transition-colors ${
                            userVote === 'up' ? 'text-green-600 bg-green-50' : 'text-muted-foreground'
                        }`}
                        aria-label="Upvote"
                    >
                        <ArrowUp className="w-5 h-5" />
                    </button>
                    <span className="text-lg font-semibold">{votes}</span>
                    <button
                        onClick={handleDownvote}
                        className={`p-1 rounded hover:bg-accent transition-colors ${
                            userVote === 'down' ? 'text-red-600 bg-red-50' : 'text-muted-foreground'
                        }`}
                        aria-label="Downvote"
                    >
                        <ArrowDown className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </Card>
         </Link>
     
    );
}