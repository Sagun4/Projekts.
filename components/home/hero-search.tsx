"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/explore?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/explore");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto flex items-center gap-2 rounded-2xl border border-border bg-card/95 p-1.5 shadow-lg shadow-black/5 dark:shadow-black/30 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all"
    >
      <Search className="size-4.5 text-muted-foreground ml-3 shrink-0" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search websites, tools, tags (e.g. AI, Design)..."
        aria-label="Search websites"
        className="flex-1 bg-transparent py-2 px-1 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none min-w-0"
      />
      <Button type="submit" size="sm" className="rounded-xl px-4 shrink-0">
        Search
        <ArrowRight className="size-3.5" />
      </Button>
    </form>
  );
}
