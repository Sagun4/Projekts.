import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES = ["AI", "Design", "Productivity", "Developer Tools", "SaaS"];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/80 bg-surface-elevated/40">
      <div className="wrapper py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border/70">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ArrowUpRight className="size-4 stroke-[2.5]" />
              </span>
              <span className="font-display font-extrabold text-lg tracking-tight">
                Projekts<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              A community-curated website showcase and voting arena. Discover
              standout sites, upvote your favorites, and share what you are
              building.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Directory
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Discover
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Explore All Websites
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?sort=votes"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Top Voted Leaderboard
                </Link>
              </li>
              <li>
                <Link
                  href="/share"
                  className="text-foreground/80 hover:text-primary transition-colors"
                >
                  Submit a Website
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Popular Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((tag) => (
                <Link
                  key={tag}
                  href={`/explore?tag=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© {currentYear} Projekts. All rights reserved.</p>
          <p>Built for makers, designers, and web enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
}
