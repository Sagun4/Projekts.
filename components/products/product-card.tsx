"use client";

import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { ProductCardProps } from "@/lib/types";
import { extractHostname, getPreviewTheme } from "@/lib/site-preview";
import SiteFavicon from "./site-favicon";
import VoteButton from "./vote-button";
import { cn } from "@/lib/utils";

function RankBadge({ rank }: { rank: number }) {
  const medalClass =
    rank === 1
      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/35"
      : rank === 2
        ? "bg-slate-400/15 text-slate-600 dark:text-slate-300 border-slate-400/35"
        : rank === 3
          ? "bg-orange-700/15 text-orange-700 dark:text-orange-400 border-orange-700/35"
          : "bg-card/85 text-muted-foreground border-border";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-2 py-0.5 font-mono tabular-nums text-[11px] font-bold backdrop-blur-sm",
        medalClass
      )}
    >
      #{String(rank).padStart(2, "0")}
    </span>
  );
}

/**
 * Curated website showcase card supporting both Gallery Grid (Godly/Awwwards style)
 * and Ranked List (Reddit/Product Hunt style) layouts with inline voting.
 */
export default function ProductCard({
  product,
  variant = "grid",
  rank,
}: ProductCardProps) {
  const hostname = extractHostname(product.websiteUrl);
  const theme = getPreviewTheme(product.slug || product.name);
  const detailHref = `/products/${product.slug}`;

  if (variant === "list") {
    return (
      <article className="group flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/40 hover:shadow-md">
        <div className="flex items-center gap-3.5 shrink-0">
          {rank !== undefined && (
            <div className="hidden sm:flex w-10 justify-center">
              <RankBadge rank={rank} />
            </div>
          )}

          <VoteButton
            productId={product.id}
            initialVoteCount={product.voteCount}
            initialUserVote={product.userVote}
            variant="vertical"
            stopPropagation
          />

          <Link href={detailHref} className="shrink-0">
            <SiteFavicon
              name={product.name}
              slug={product.slug}
              hostname={hostname}
              size="md"
            />
          </Link>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {rank !== undefined && (
              <span className="sm:hidden">
                <RankBadge rank={rank} />
              </span>
            )}
            <Link
              href={detailHref}
              className="font-display text-base sm:text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors truncate"
            >
              {product.name}
            </Link>
            {hostname && (
              <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                <Globe className="size-3" />
                {hostname}
              </span>
            )}
          </div>

          {product.tagline && (
            <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
              {product.tagline}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {product.tags?.slice(0, 4).map((tag) => (
              <Link
                key={tag}
                href={`/explore?tag=${encodeURIComponent(tag)}`}
                className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                {tag}
              </Link>
            ))}
            {product.createdAt && (
              <span className="text-[11px] text-muted-foreground/80 ml-1">
                •{" "}
                {formatDistanceToNow(new Date(product.createdAt), {
                  addSuffix: true,
                })}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/60">
          {product.websiteUrl && (
            <a
              href={product.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              Visit
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1 rounded-xl bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Details
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl">
      {/* Mini Browser Window Preview Canvas */}
      <Link
        href={detailHref}
        className="block border-b border-border/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-2 bg-surface-elevated/90 px-3.5 py-2 border-b border-border/60">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="size-2 rounded-full bg-foreground/20 group-hover:bg-rose-400/80 transition-colors" />
            <span className="size-2 rounded-full bg-foreground/20 group-hover:bg-amber-400/80 transition-colors" />
            <span className="size-2 rounded-full bg-foreground/20 group-hover:bg-emerald-400/80 transition-colors" />
          </div>
          <div className="flex-1 min-w-0 flex justify-center">
            <span className="inline-flex items-center gap-1 rounded-md bg-background/80 border border-border/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground truncate max-w-[180px]">
              <Globe className="size-2.5 shrink-0 opacity-70" />
              <span className="truncate">{hostname || `${product.slug}.site`}</span>
            </span>
          </div>
          <div className="shrink-0">
            {rank !== undefined ? (
              <RankBadge rank={rank} />
            ) : (
              <span className="inline-block w-7" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* Deterministic Website Preview Surface */}
        <div
          className={cn(
            "relative h-36 sm:h-40 w-full overflow-hidden bg-linear-to-br p-5 flex items-center justify-center",
            theme.canvasClass
          )}
        >
          <div className="absolute inset-0 bg-dot-grid opacity-60" />
          <div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 size-36 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125"
            style={{ background: theme.glowStyle }}
          />
          <div className="relative flex flex-col items-center gap-2.5 text-center transition-transform duration-300 group-hover:scale-105">
            <SiteFavicon
              name={product.name}
              slug={product.slug}
              hostname={hostname}
              size="lg"
            />
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md",
                theme.badgeClass
              )}
            >
              {product.tags?.[0] || "Showcase"}
            </span>
          </div>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 gap-3">
        <Link href={detailHref} className="block space-y-1">
          <h3 className="font-display text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          {product.tagline && (
            <p className="text-xs font-medium text-muted-foreground line-clamp-1">
              {product.tagline}
            </p>
          )}
        </Link>

        {product.description && (
          <p className="text-sm text-muted-foreground/90 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        )}

        {product.tags && product.tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {product.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/explore?tag=${encodeURIComponent(tag)}`}
                className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
              >
                {tag}
              </Link>
            ))}
            {product.tags.length > 3 && (
              <span className="px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                +{product.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Interactive Voting & Visit Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-border/70 bg-surface-elevated/50 px-4 py-2.5">
        <VoteButton
          productId={product.id}
          initialVoteCount={product.voteCount}
          initialUserVote={product.userVote}
          variant="pill"
          stopPropagation
        />

        <div className="flex items-center gap-1.5">
          {product.websiteUrl && (
            <a
              href={product.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${product.name}`}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              Visit
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
          <Link
            href={detailHref}
            className="inline-flex items-center rounded-full px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
