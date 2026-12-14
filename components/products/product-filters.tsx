"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  SortAsc,
  LayoutGrid,
  List,
  X,
  RotateCcw,
} from "lucide-react";
import ProductCard from "./product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProductWithVote } from "@/lib/types";
import { cn } from "@/lib/utils";

type SortOption = "votes" | "newest" | "oldest" | "name";
type ViewMode = "grid" | "list";

interface ProductFiltersProps {
  products: ProductWithVote[];
  initialQuery?: string;
  initialTag?: string;
  initialSort?: SortOption;
  initialView?: ViewMode;
}

export default function ProductFilters({
  products,
  initialQuery = "",
  initialTag = "",
  initialSort = "votes",
  initialView = "grid",
}: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedTag, setSelectedTag] = useState(initialTag);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [viewMode, setViewMode] = useState<ViewMode>(initialView);

  // Extract unique tags sorted by frequency
  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      for (const raw of product.tags ?? []) {
        const tag = raw.trim();
        if (tag) counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  }, [products]);

  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const activeTag = selectedTag.trim().toLowerCase();

    const filtered = products.filter((product) => {
      if (activeTag) {
        const hasTag = product.tags?.some(
          (t) => t.trim().toLowerCase() === activeTag
        );
        if (!hasTag) return false;
      }

      if (!query) return true;

      const matchesName = product.name.toLowerCase().includes(query);
      const matchesTagline = product.tagline?.toLowerCase().includes(query);
      const matchesDescription = product.description
        ?.toLowerCase()
        .includes(query);
      const matchesUrl = product.websiteUrl?.toLowerCase().includes(query);
      const matchesTags = product.tags?.some((tag) =>
        tag.toLowerCase().includes(query)
      );

      return (
        matchesName ||
        matchesTagline ||
        matchesDescription ||
        matchesUrl ||
        matchesTags
      );
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "votes":
        sorted.sort((a, b) => b.voteCount - a.voteCount);
        break;
      case "newest":
        sorted.sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        });
        break;
      case "oldest":
        sorted.sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateA - dateB;
        });
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return sorted;
  }, [products, searchQuery, selectedTag, sortBy]);

  const hasActiveFilters = Boolean(searchQuery.trim() || selectedTag.trim());
  const showLeaderboardRank = sortBy === "votes" && !hasActiveFilters;

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedTag("");
  };

  return (
    <div className="space-y-6">
      {/* Search, Sort & View Controls */}
      <div className="rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search websites by name, domain, tags, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-9 h-10 rounded-xl bg-background"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Sort Select */}
            <div className="flex items-center gap-2 flex-1 md:flex-initial">
              <SortAsc className="size-4 text-muted-foreground hidden sm:block shrink-0" />
              <Select
                value={sortBy}
                onValueChange={(value: SortOption) => setSortBy(value)}
              >
                <SelectTrigger className="w-full md:w-44 h-10 rounded-xl bg-background">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="votes">Top Voted</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="name">Alphabetical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Grid / Ranked Feed Toggle */}
            <div
              role="group"
              aria-label="Layout view"
              className="inline-flex items-center rounded-xl border border-border bg-surface-elevated p-1 shrink-0"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Gallery grid view"
                aria-pressed={viewMode === "grid"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  viewMode === "grid"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <LayoutGrid className="size-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="Ranked feed view"
                aria-pressed={viewMode === "list"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                  viewMode === "list"
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <List className="size-3.5" />
                <span className="hidden sm:inline">Feed</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category / Tag Pills */}
        {availableTags.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
            <button
              type="button"
              onClick={() => setSelectedTag("")}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                selectedTag === ""
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              All ({products.length})
            </button>
            {availableTags.map(({ tag, count }) => {
              const active =
                selectedTag.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? "" : tag)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  )}
                >
                  {tag}{" "}
                  <span className="opacity-70 font-mono text-[10px]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Count & Active Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>
          Showing{" "}
          <span className="font-mono font-semibold text-foreground">
            {filteredAndSortedProducts.length}
          </span>{" "}
          of{" "}
          <span className="font-mono font-semibold text-foreground">
            {products.length}
          </span>{" "}
          websites
          {selectedTag && (
            <>
              {" "}
              in <span className="font-medium text-primary">#{selectedTag}</span>
            </>
          )}
          {searchQuery.trim() && (
            <>
              {" "}
              matching{" "}
              <span className="font-medium text-foreground">
                &ldquo;{searchQuery.trim()}&rdquo;
              </span>
            </>
          )}
        </div>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-8 rounded-full text-xs gap-1.5"
          >
            <RotateCcw className="size-3.5" />
            Reset filters
          </Button>
        )}
      </div>

      {/* Showcase Results */}
      {filteredAndSortedProducts.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid-wrapper">
            {filteredAndSortedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="grid"
                rank={showLeaderboardRank ? index + 1 : undefined}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredAndSortedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="list"
                rank={showLeaderboardRank ? index + 1 : undefined}
              />
            ))}
          </div>
        )
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 text-center py-20 px-4">
          <p className="font-display text-lg font-bold text-foreground mb-1">
            No websites match your filters
          </p>
          <p className="text-sm text-muted-foreground mb-5">
            Try adjusting your search keywords or clearing the selected tag.
          </p>
          {hasActiveFilters && (
            <Button
              variant="outline"
              onClick={resetFilters}
              className="rounded-full"
            >
              Clear all filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
