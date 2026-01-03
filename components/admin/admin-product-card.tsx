"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Trash2, ExternalLink } from "lucide-react";
import { approveProduct, rejectProduct, deleteProduct } from "@/lib/products/admin-actions";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

interface Product {
  id: number;
  name: string;
  slug: string;
  tagline?: string | null;
  description?: string | null;
  tags?: string[] | null;
  websiteUrl?: string | null;
  voteCount: number;
  status?: string | null;
  submittedBy?: string | null;
  createdAt?: Date | null;
}

export default function AdminProductCard({ product }: { product: Product }) {
  const [isLoading, setIsLoading] = useState(false);
  const [localStatus, setLocalStatus] = useState(product.status);

  const handleApprove = async () => {
    setIsLoading(true);
    const result = await approveProduct(product.id);
    if (result.success) {
      setLocalStatus("approved");
      toast.success("Product Approved", {
        description: `"${product.name}" has been approved and is now visible.`,
      });
    } else {
      toast.error("Approval Failed", {
        description: result.error || "Failed to approve product",
      });
    }
    setIsLoading(false);
  };

  const handleReject = async () => {
    setIsLoading(true);
    const result = await rejectProduct(product.id);
    if (result.success) {
      setLocalStatus("rejected");
      toast.success("Product Rejected", {
        description: `"${product.name}" has been rejected.`,
      });
    } else {
      toast.error("Rejection Failed", {
        description: result.error || "Failed to reject product",
      });
    }
    setIsLoading(false);
  };

  const handleDelete = async () => {
    toast.warning(`Delete "${product.name}"?`, {
      description: "This action cannot be undone.",
      action: {
        label: "Delete",
        onClick: async () => {
          setIsLoading(true);
          const result = await deleteProduct(product.id);
          if (result.success) {
            toast.success("Product Deleted", {
              description: `"${product.name}" has been permanently deleted.`,
            });
          } else {
            toast.error("Deletion Failed", {
              description: result.error || "Failed to delete product",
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
        return <Badge className="bg-green-500">Approved</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
      default:
        return <Badge variant="outline">{localStatus}</Badge>;
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold">{product.name}</h3>
              {getStatusBadge()}
            </div>
            {product.tagline && (
              <p className="text-sm text-muted-foreground mb-2">{product.tagline}</p>
            )}
          </div>
          <div className="text-right text-sm text-muted-foreground">
            <div>Votes: {product.voteCount}</div>
          </div>
        </div>

        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag, index) => (
              <Badge key={index} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Description */}
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-3">
            {product.description}
          </p>
        )}

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {product.submittedBy && (
            <span>By: {product.submittedBy}</span>
          )}
          {product.createdAt && (
            <span>
              {formatDistanceToNow(new Date(product.createdAt), { addSuffix: true })}
            </span>
          )}
          {product.websiteUrl && (
            <a 
              href={product.websiteUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-primary"
            >
              Visit <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        {/* Admin Actions */}
        <div className="flex gap-2 pt-2 border-t">
          {localStatus === "pending" && (
            <>
              <Button
                onClick={handleApprove}
                disabled={isLoading}
                size="sm"
                className="flex-1"
              >
                <Check className="h-4 w-4 mr-1" />
                Approve
              </Button>
              <Button
                onClick={handleReject}
                disabled={isLoading}
                variant="outline"
                size="sm"
                className="flex-1"
              >
                <X className="h-4 w-4 mr-1" />
                Reject
              </Button>
            </>
          )}
          {localStatus === "rejected" && (
            <Button
              onClick={handleApprove}
              disabled={isLoading}
              size="sm"
              className="flex-1"
            >
              <Check className="h-4 w-4 mr-1" />
              Approve
            </Button>
          )}
          {localStatus === "approved" && (
            <Button
              onClick={handleReject}
              disabled={isLoading}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              <X className="h-4 w-4 mr-1" />
              Reject
            </Button>
          )}
          <Button
            onClick={handleDelete}
            disabled={isLoading}
            variant="destructive"
            size="sm"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
