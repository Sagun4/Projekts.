import { notFound } from "next/navigation";
import { getProductBySlug, getUserVote } from "@/lib/products/product-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import VoteButton from "@/components/products/vote-button";

export default async function Page({
    params
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    
    // Fetch product by slug (id is actually the slug)
    const product = await getProductBySlug(id);

    if (!product) {
        notFound();
    }

    // Get user's vote for this product
    const userVote = await getUserVote(product.id);

    return (
        <div className="min-h-screen bg-background">
            <div className="wrapper py-6 sm:py-8 md:py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Back button */}
                    <Link 
                        href="/explore" 
                        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-4 sm:mb-6 group"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        <span>Back to Products</span>
                    </Link>

                    {/* Product Header */}
                    <Card className="mb-6 sm:mb-8">
                        <CardHeader className="p-4 sm:p-6">
                            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                                <div className="flex-1 w-full">
                                    <CardTitle className="text-2xl sm:text-3xl mb-2">{product.name}</CardTitle>
                                    {product.tagline && (
                                        <CardDescription className="text-base sm:text-lg">
                                            {product.tagline}
                                        </CardDescription>
                                    )}
                                </div>
                                <div className="w-full sm:w-auto flex justify-center sm:justify-end">
                                    <VoteButton 
                                        productId={product.id} 
                                        initialVoteCount={product.voteCount}
                                        initialUserVote={userVote}
                                    />
                                </div>
                            </div>

                            {/* Tags */}
                            {product.tags && product.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {product.tags.map((tag, index) => (
                                        <Badge key={index} variant="secondary" className="text-xs sm:text-sm">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            )}

                            {/* Meta info */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mt-4">
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                                    <span>
                                        Added {product.createdAt ? formatDistanceToNow(new Date(product.createdAt), { addSuffix: true }) : 'recently'}
                                    </span>
                                </div>
                                {product.submittedBy && (
                                    <div>
                                        by <span className="font-medium">{product.submittedBy}</span>
                                    </div>
                                )}
                            </div>
                        </CardHeader>

                        <CardContent className="p-4 sm:p-6">
                            {/* Website Link */}
                            {product.websiteUrl && (
                                <Button asChild className="w-full sm:w-auto mb-6">
                                    <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer">
                                        Visit Website <ExternalLink className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                            )}

                            {/* Description */}
                            {product.description && (
                                <div className="prose dark:prose-invert max-w-none">
                                    <h3 className="text-lg sm:text-xl font-semibold mb-3">About</h3>
                                    <p className="whitespace-pre-wrap text-muted-foreground leading-relaxed text-sm sm:text-base">
                                        {product.description}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Status Badge */}
                    {product.status && product.status !== 'approved' && (
                        <Card className="bg-muted/50">
                            <CardContent className="py-4">
                                <div className="flex items-center gap-2">
                                    <Badge variant={product.status === 'pending' ? 'secondary' : 'destructive'}>
                                        {product.status.toUpperCase()}
                                    </Badge>
                                    <span className="text-sm text-muted-foreground">
                                        {product.status === 'pending' && 'This product is pending review'}
                                        {product.status === 'rejected' && 'This product was rejected'}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}