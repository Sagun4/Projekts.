import { Suspense } from "react";
import HeroSection from "../components/home/hero-section";
import Featured from "../components/home/featured";
import RecentlyAdded from "../components/home/recently-added";

export const dynamic = 'force-dynamic';

function FeaturedSkeleton() {
  return (
    <section className="py-20 bg-muted/dark">
      <div className="wrapper">
        <div className="h-16 mb-8 animate-pulse bg-muted rounded" />
        <div className="grid-wrapper">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 animate-pulse bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    </section>
  );
}

function RecentlyAddedSkeleton() {
  return (
    <section className="py-20 bg-muted/dark">
      <div className="wrapper">
        <div className="h-16 mb-8 animate-pulse bg-muted rounded" />
        <div className="grid-wrapper">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 animate-pulse bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <div>
      <HeroSection />
      <Suspense fallback={<FeaturedSkeleton />}>
        <Featured />
      </Suspense>
      <Suspense fallback={<RecentlyAddedSkeleton />}>
        <RecentlyAdded />
      </Suspense>
    </div>
  );
}