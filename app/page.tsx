import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import HeroSection from "../components/home/hero-section";
import Featured from "../components/home/featured";
import RecentlyAdded from "../components/home/recently-added";
import { getSiteStats } from "@/lib/products/products-select";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

function SectionSkeleton() {
  return (
    <section className="py-16 sm:py-20">
      <div className="wrapper">
        <div className="h-14 w-72 mb-8 animate-pulse bg-muted rounded-xl" />
        <div className="grid-wrapper">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-80 animate-pulse bg-muted rounded-2xl border border-border/50"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function Page() {
  const stats = await getSiteStats();

  return (
    <div>
      <HeroSection stats={stats} />

      <Suspense fallback={<SectionSkeleton />}>
        <Featured />
      </Suspense>

      <Suspense fallback={<SectionSkeleton />}>
        <RecentlyAdded />
      </Suspense>

      {/* Bottom Submission Callout */}
      <section className="py-16 sm:py-20 border-t border-border/70">
        <div className="wrapper">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-12 text-center shadow-sm">
            <div className="absolute inset-0 bg-dot-grid opacity-40" />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-primary/15 blur-3xl"
            />
            <div className="relative max-w-2xl mx-auto space-y-5">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-primary">
                Share Your Work
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Built a website you&apos;re proud of?
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Submit your site to the Projekts. directory to get discovered,
                collect upvotes from fellow makers, and climb the community
                leaderboard.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Button asChild size="lg" className="rounded-full px-7">
                  <Link href="/share" className="gap-2">
                    <Plus className="size-4" />
                    Submit Your Website
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7"
                >
                  <Link href="/explore" className="gap-2">
                    Browse Directory
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
