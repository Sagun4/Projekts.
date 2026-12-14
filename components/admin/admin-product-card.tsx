"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Trash2, ExternalLink, Loader2 } from "lucide-react";
import {
  approveProduct,
  rejectProduct,
  deleteProduct,
} from "@/lib/products/admin-actions";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import type { Product } from "@/lib/types";
import { extractHostname } from "@/lib/site-preview";
import SiteFavicon from "@/components/products/site-favicon";

interface AdminProductCardProps {
  product: Product;
}

/**
 * Admin moderation card with approve, reject, and delete actions
 * synchronized with server revalidation via router.refresh().
 */
export default function AdminProductCard({ product }: AdminProductCardProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [localStatus, setLocalStatus] = useState<string | null>(
    product.status ?? null
  );
  const hostname = extractHostname(product.websiteUrl);

  const handleApprove = async () => {
    setIsLoading(true);
    const result = await approveProduct(product.id);
    if (result.success) {
      setLocalStatus("approved");
      toast.success("Website Approved", {
        description: `"${product.name}" is now live in the directory.`,
      });
      router.refresh();
    } else {
      toast.error("Approval Failed", {
        description: result.error || "Failed to approve website",
      });
    }
    setIsLoading(false);
  };

  const handleReject = async () => {
    setIsLoading(true);
    const result = await rejectProduct(product.id);
    if (result.success) {
      setLocalStatus("rejected");
      toast.success("Website Rejected", {
        description: `"${product.name}" has been marked as rejected.`,
      });
      router.refresh();
    } else {
      toast.error("Rejection Failed", {
        description: result.error || "Failed to reject website",
      });
    }
    setIsLoading(false);
  };

  const handleDelete = async () => {
    toast.warning(`Delete "${product.name}"?`, {
      description: "This action permanently removes the submission and votes.",
      action: {
        label: "Delete",
        onClick: async () => {
          setIsLoading(true);
          const result = await deleteProduct(product.id);
          if (result.success) {
            toast.success("Website Deleted", {
              description: `"${product.name}" has been permanently deleted.`,
            });
            router.refresh();
          } else {
            toast.error("Deletion Failed", {
              description: result.error || "Failed to delete website",
            });
            setIsLoading(false);
          }
        },
      },
      cancel: {
        label: "Cancel",
        onClick: () => {},
      },
    });
  };

  const getStatusBadge = () => {
    switch (localStatus) {
      case "approved":
        return (
          <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30">
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30">
            Rejected
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30">
            Pending
          </Badge>
        );
      default:
        return <Badge variant="outline">{localStatus}</Badge>;
    }
  };

  return (
    <Card className="rounded-2xl border-border p-5 sm:p-6">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <SiteFavicon
              name={product.name}
              slug={product.slug}
              hostname={hostname}
              size="md"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Link
                  href={`/products/${product.slug}`}
                  className="font-display text-lg font-bold hover:text-primary transition-colors truncate"
                >
                  {product.name}
                </Link>
                {getStatusBadge()}
              </div>
              {product.tagline && (
                <p className="text-sm text-muted-foreground">
                  {product.tagline}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 rounded-xl border border-border bg-surface-elevated px-3 py-1.5 text-xs">
            <span className="text-muted-foreground">Score:</span>
            <span className="font-mono tabular-nums font-bold text-foreground">
              {product.voteCount}
            </span>
          </div>
        </div>

        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="rounded-full text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {product.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {product.submittedBy && <span>By: {product.submittedBy}</span>}
          {product.createdAt && (
            <span>
              {formatDistanceToNow(new Date(product.createdAt), {
                addSuffix: true,
              })}
            </span>
          )}
          {product.websiteUrl && (
            <a
              href={product.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-primary hover:underline"
            >
              {hostname || "Visit URL"} <ExternalLink className="size-3" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-3 border-t border-border/70">
          {(localStatus === "pending" || localStatus === "rejected") && (
            <Button
              onClick={handleApprove}
              disabled={isLoading}
              size="sm"
              className="flex-1 rounded-xl"
            >
              {isLoading ? (
                <Loader2 className="size-4 mr-1.5 animate-spin" />
              ) : (
                <Check className="size-4 mr-1.5" />
              )}
              Approve
            </Button>
          )}
          {(localStatus === "pending" || localStatus === "approved") && (
            <Button
              onClick={handleReject}
              disabled={isLoading}
              variant="outline"
              size="sm"
              className="flex-1 rounded-xl"
            >
              <X className="size-4 mr-1.5" />
              Reject
            </Button>
          )}
          <Button
            onClick={handleDelete}
            disabled={isLoading}
            variant="destructive"
            size="sm"
            className="rounded-xl"
            aria-label={`Delete ${product.name}`}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
