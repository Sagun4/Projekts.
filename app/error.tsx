"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
    toast.error("Something went wrong!", {
      description: "An error occurred while loading this page.",
    });
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center bg-background py-20 px-4">
      <div className="max-w-md w-full rounded-3xl border border-border bg-card p-8 sm:p-10 text-center shadow-sm">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive mx-auto mb-4">
          <AlertTriangle className="size-6" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-7">
          We encountered an unexpected error while loading this page. Try again
          or head back to the showcase.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={reset} className="rounded-full gap-2">
            <RotateCcw className="size-4" />
            Try Again
          </Button>
          <Button variant="outline" asChild className="rounded-full">
            <Link href="/" className="gap-2">
              <Home className="size-4" />
              Go Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
