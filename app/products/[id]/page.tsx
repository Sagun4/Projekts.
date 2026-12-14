import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Globe,
  Tag,
  User,
  Clock,
  AlertCircle,
} from "lucide-react";
import { getProductBySlug, getUserVote } from "@/lib/products/product-actions";
import { getRelatedProducts } from "@/lib/products/products-select";
import { extractHostname, getPreviewTheme } from "@/lib/site-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import VoteButton from "@/components/products/vote-button";
import SiteFavicon from "@/components/products/site-favicon";
import ProductCard from "@/components/products/product-card";
import ShareButton from "@/components/products/share-button";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductBySlug(id);
  if (!product) {
    return { title: "Website Not Found" };
  }
  return {
    title: product.name,
    description:
      product.tagline ||
      product.description ||
      `Explore ${product.name} on Projekts.`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProductBySlug(id);

  if (!product) {
    notFound();
  }

  const [userVote, relatedProducts] = await Promise.all([
    getUserVote(product.id),
    getRelatedProducts(product.id, product.tags ?? null, 3),
  ]);

  const hostname = extractHostname(product.websiteUrl);
  const theme = getPreviewTheme(product.slug || product.name);

  return (
    <div className="min-h-screen bg-background">
      <div className="wrapper py-8 sm:py-12">
        {/* Back Breadcrumb */}
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6 group"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Explore</span>
        </Link>

        {/* Moderation Status Banner if not approved */}
        {product.status && product.status !== "approved" && (
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
            {product.status === "pending" ? (
              <Clock className="size-4 text-amber-600 dark:text-amber-400 shrink-0" />
            ) : (
              <AlertCircle className="size-4 text-destructive shrink-0" />
            )}
            <Badge
              variant={
                product.status === "pending" ? "secondary" : "destructive"
              }
              className="uppercase font-mono text-[10px]"
            >
              {product.status}
            </Badge>
            <span className="text-foreground/85">
              {product.status === "pending" &&
                "This website submission is currently pending admin review."}
              {product.status === "rejected" &&
                "This website submission was not approved for the public directory."}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Browser Frame Showcase Header */}
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              {/* macOS-style Browser Chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-border/70 bg-surface-elevated px-4 py-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="size-2.5 rounded-full bg-rose-400/75" />
                  <span className="size-2.5 rounded-full bg-amber-400/75" />
                  <span className="size-2.5 rounded-full bg-emerald-400/75" />
                </div>

                {product.websiteUrl ? (
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 max-w-md mx-auto flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors truncate"
                  >
                    <Globe className="size-3 shrink-0" />
                    <span className="truncate">{product.websiteUrl}</span>
                    <ArrowUpRight className="size-3 shrink-0 opacity-70" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted-foreground">
                    {product.slug}
                  </span>
                )}

                <span className="w-10 hidden sm:block" aria-hidden="true" />
              </div>

              {/* Hero Preview Canvas */}
              <div
                className={cn(
                  "relative overflow-hidden bg-linear-to-br p-8 sm:p-10",
                  theme.canvasClass
                )}
              >
                <div className="absolute inset-0 bg-dot-grid opacity-55" />
                <div
                  className="absolute -bottom-12 right-8 size-56 rounded-full blur-3xl"
                  style={{ background: theme.glowStyle }}
                />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <SiteFavicon
                      name={product.name}
                      slug={product.slug}
                      hostname={hostname}
                      size="lg"
                    />
                    <div className="space-y-1.5">
                      <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                        {product.name}
                      </h1>
                      {product.tagline && (
                        <p className="text-sm sm:text-base text-foreground/80 max-w-xl leading-relaxed">
                          {product.tagline}
                        </p>
                      )}
                    </div>
                  </div>

                  {product.websiteUrl && (
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full shrink-0 shadow-md shadow-primary/20"
                    >
                      <a
                        href={product.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-2"
                      >
                        Visit Website
                        <ArrowUpRight className="size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-foreground mb-3">
                  About this website
                </h2>
                {product.description ? (
                  <p className="whitespace-pre-wrap text-sm sm:text-base text-foreground/85 leading-relaxed">
                    {product.description}
                  </p>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    No extended description was provided for this website.
                  </p>
                )}
              </div>

              {product.tags && product.tags.length > 0 && (
                <div className="pt-5 border-t border-border/70">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    <Tag className="size-3.5" />
                    Tags & Categories
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/explore?tag=${encodeURIComponent(tag)}`}
                        className="rounded-full border border-border bg-surface-elevated px-3.5 py-1 text-xs font-medium text-foreground/85 hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* Community Voting Card */}
            <div className="rounded-3xl border border-border bg-card p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-base font-bold text-foreground">
                    Community Vote
                  </h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Upvote if this site inspires you, or downvote if it misses
                    the mark.
                  </p>
                </div>
                <VoteButton
                  productId={product.id}
                  initialVoteCount={product.voteCount}
                  initialUserVote={userVote}
                  variant="vertical"
                  stopPropagation={false}
                />
              </div>

              <div className="pt-2 space-y-2.5">
                {product.websiteUrl && (
                  <Button asChild className="w-full rounded-xl gap-2">
                    <a
                      href={product.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Live Site
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                )}
                <ShareButton />
              </div>
            </div>

            {/* Metadata Card */}
            <div className="rounded-3xl border border-border bg-card p-6 space-y-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Website Details
              </h3>
              <dl className="space-y-3 text-sm">
                {hostname && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Globe className="size-4" />
                      Domain
                    </dt>
                    <dd className="font-mono text-xs font-medium text-foreground truncate">
                      {hostname}
                    </dd>
                  </div>
                )}

                {product.submittedBy && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <User className="size-4" />
                      Submitted by
                    </dt>
                    <dd className="font-medium text-foreground truncate">
                      {product.submittedBy}
                    </dd>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="size-4" />
                    Listed
                  </dt>
                  <dd className="text-foreground">
                    {product.createdAt
                      ? formatDistanceToNow(new Date(product.createdAt), {
                          addSuffix: true,
                        })
                      : "recently"}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Related Websites */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-border/70">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  More Websites to Explore
                </h2>
                <p className="text-sm text-muted-foreground">
                  Similar or top-ranked websites from the community
                </p>
              </div>
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/explore">Explore All</Link>
              </Button>
            </div>
            <div className="grid-wrapper">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
