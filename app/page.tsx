import { Suspense } from "react";
import HeroSection from "../components/home/hero-section";
import Featured from "../components/home/featured";
import RecentlyAdded from "../components/home/recently-added";

export const dynamic = 'force-dynamic';

function SectionSkeleton() {
  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="h-16 mb-8 animate-pulse bg-muted rounded" />
        <div className="grid-wrapper">
          {Array.from({ length: 6 }, (_, i) => (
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
      <Suspense fallback={<SectionSkeleton />}>
        <Featured />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <RecentlyAdded />
      </Suspense>
    </div>
  );
}