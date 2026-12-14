import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center bg-background py-20 px-4">
      <div className="max-w-md w-full rounded-3xl border border-border bg-card p-8 sm:p-10 text-center shadow-sm">
        <span className="inline-block font-mono text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Error 404
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-7">
          The website showcase or page you&apos;re looking for doesn&apos;t
          exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="rounded-full">
            <Link href="/" className="gap-2">
              <Home className="size-4" />
              Return Home
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/explore" className="gap-2">
              <Compass className="size-4" />
              Explore Showcase
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
