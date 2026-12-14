"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Search, Clock, CheckCircle2, XCircle, Layers } from "lucide-react";
import AdminProductCard from "./admin-product-card";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

type StatusTab = "all" | "pending" | "approved" | "rejected";

export default function AdminDashboard({ products }: { products: Product[] }) {
  const [activeTab, setActiveTab] = useState<StatusTab>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const pending = products.filter((p) => p.status === "pending").length;
    const approved = products.filter((p) => p.status === "approved").length;
    const rejected = products.filter((p) => p.status === "rejected").length;
    return {
      all: products.length,
      pending,
      approved,
      rejected,
    };
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (activeTab !== "all" && p.status !== activeTab) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.tagline?.toLowerCase().includes(q) ||
        p.submittedBy?.toLowerCase().includes(q)
      );
    });
  }, [products, activeTab, query]);

  const tabs: { id: StatusTab; label: string; count: number }[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "pending", label: "Pending", count: counts.pending },
    { id: "approved", label: "Approved", count: counts.approved },
    { id: "rejected", label: "Rejected", count: counts.rejected },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium">Total Submissions</span>
            <Layers className="size-4" />
          </div>
          <div className="font-mono tabular-nums text-3xl font-bold">
            {counts.all}
          </div>
        </div>

        <div
          className={cn(
            "rounded-2xl border p-5",
            counts.pending > 0
              ? "border-amber-500/35 bg-amber-500/10"
              : "border-border bg-card"
          )}
        >
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium">Pending Review</span>
            <Clock className="size-4 text-amber-500" />
          </div>
          <div className="font-mono tabular-nums text-3xl font-bold">
            {counts.pending}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium">Approved Live</span>
            <CheckCircle2 className="size-4 text-emerald-500" />
          </div>
          <div className="font-mono tabular-nums text-3xl font-bold">
            {counts.approved}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium">Rejected</span>
            <XCircle className="size-4 text-rose-500" />
          </div>
          <div className="font-mono tabular-nums text-3xl font-bold">
            {counts.rejected}
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-elevated text-muted-foreground hover:text-foreground"
              )}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] opacity-80">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Filter submissions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 h-9 rounded-xl"
          />
        </div>
      </div>

      {/* Submission Cards */}
      {filtered.length > 0 ? (
        <div className="grid gap-4">
          {filtered.map((product) => (
            <AdminProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 text-center py-16 px-4">
          <p className="text-muted-foreground">
            No submissions match this filter.
          </p>
        </div>
      )}
    </div>
  );
}
