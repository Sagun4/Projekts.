import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Compass,
  Globe,
  ThumbsUp,
  Layers,
  Plus,
} from "lucide-react";
import type { SiteStats } from "@/lib/types";
import HeroSearch from "./hero-search";

interface HeroSectionProps {
  stats: SiteStats;
}

export default function HeroSection({ stats }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-background py-14 sm:py-20 lg:py-24">
      {/* Subtle architectural dot grid & ambient top glow */}
      <div className="absolute inset-0 bg-dot-grid opacity-45 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 h-80 w-[42rem] rounded-full bg-primary/12 blur-3xl -z-10"
      />

      <div className="wrapper">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs backdrop-blur-sm mb-6">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-primary" />
            </span>
            <span>Community-Ranked Website Showcase</span>
          </div>

          {/* Display Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.06] mb-5">
            Discover websites{" "}
            <span className="text-primary">worth bookmarking.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
            Explore standout web products, indie tools, and design-forward sites.
            Upvote the gems, downvote the noise, and submit what you built.
          </p>

          {/* Search Bar */}
          <div className="w-full mb-6">
            <HeroSearch />
          </div>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-8">
            <Button
              asChild
              size="lg"
              className="rounded-full px-7 w-full sm:w-auto shadow-md shadow-primary/20"
            >
              <Link href="/explore" className="gap-2">
                <Compass className="size-4" />
                Explore Showcase
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-7 w-full sm:w-auto bg-card/80 hover:border-primary/40"
            >
              <Link href="/share" className="gap-2">
                <Plus className="size-4" />
                Submit Your Website
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          {/* Live Category Quick-Filter Chips */}
          {stats.topTags.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
              <span className="text-xs font-medium text-muted-foreground mr-1">
                Trending tags:
              </span>
              {stats.topTags.slice(0, 6).map(({ tag }) => (
                <Link
                  key={tag}
                  href={`/explore?tag=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}

          {/* Real Live Stats Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-3xl">
            <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-card/85 p-4 text-left backdrop-blur-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Globe className="size-5" />
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-bold text-foreground">
                  {stats.totalWebsites}
                </div>
                <div className="text-xs font-medium text-muted-foreground">
                  Websites Showcased
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-card/85 p-4 text-left backdrop-blur-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-upvote/10 text-upvote">
                <ThumbsUp className="size-5" />
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-bold text-foreground">
                  {stats.totalVotes.toLocaleString()}
                </div>
                <div className="text-xs font-medium text-muted-foreground">
                  Community Votes Cast
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-card/85 p-4 text-left backdrop-blur-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-downvote/10 text-downvote">
                <Layers className="size-5" />
              </div>
              <div>
                <div className="font-mono tabular-nums text-2xl font-bold text-foreground">
                  {stats.totalCategories}
                </div>
                <div className="text-xs font-medium text-muted-foreground">
                  Active Categories
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
