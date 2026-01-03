"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp, ArrowDown, Loader2 } from "lucide-react";
import { upvoteProduct, downvoteProduct } from "@/lib/products/product-actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface VoteButtonProps {
  productId: number;
  initialVoteCount: number;
  initialUserVote?: string | null;
}

export default function VoteButton({ productId, initialVoteCount, initialUserVote }: VoteButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [voteCount, setVoteCount] = useState(initialVoteCount);
  const [userVote, setUserVote] = useState<'up' | 'down' | null>(initialUserVote as 'up' | 'down' | null);
  const [isVoting, setIsVoting] = useState(false);

  const handleUpvote = async () => {
    if (isVoting || isPending) return;

    setIsVoting(true);

    try {
      const result = await upvoteProduct(productId);

      if (result.success && result.newVoteCount !== undefined) {
        setVoteCount(result.newVoteCount);
        setUserVote(result.userVote as 'up' | 'down' | null);
        
        // Use startTransition for better UI updates
        startTransition(() => {
          router.refresh();
        });
      } else if (result.error) {
        toast.error("Vote Failed", {
          description: result.error,
        });
      }
    } catch (error) {
      console.error("Error upvoting:", error);
      toast.error("Error", {
        description: "An error occurred while voting. Please try again.",
      });
    } finally {
      setIsVoting(false);
    }
  };

  const handleDownvote = async () => {
    if (isVoting || isPending) return;

    setIsVoting(true);

    try {
      const result = await downvoteProduct(productId);

      if (result.success && result.newVoteCount !== undefined) {
        setVoteCount(result.newVoteCount);
        setUserVote(result.userVote as 'up' | 'down' | null);
        
        // Use startTransition for better UI updates
        startTransition(() => {
          router.refresh();
        });
      } else if (result.error) {
        toast.error("Vote Failed", {
          description: result.error,
        });
      }
    } catch (error) {
      console.error("Error downvoting:", error);
      toast.error("Error", {
        description: "An error occurred while voting. Please try again.",
      });
    } finally {
      setIsVoting(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-1 bg-muted rounded-lg p-3">
      <Button
        variant="ghost"
        size="sm"
        className={`h-8 w-8 p-0 transition-colors ${
          userVote === 'up' 
            ? 'bg-primary/20 text-primary hover:bg-primary/30' 
            : 'hover:bg-primary/10 hover:text-primary'
        }`}
        onClick={handleUpvote}
        disabled={isVoting || isPending}
      >
        {isVoting || isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <ArrowUp className={`h-5 w-5 ${userVote === 'up' ? 'fill-current' : ''}`} />
        )}
      </Button>
      
      <span className="font-bold text-lg">{voteCount}</span>
      
      <Button
        variant="ghost"
        size="sm"
        className={`h-8 w-8 p-0 transition-colors ${
          userVote === 'down' 
            ? 'bg-destructive/20 text-destructive hover:bg-destructive/30' 
            : 'hover:bg-destructive/10 hover:text-destructive'
        }`}
        onClick={handleDownvote}
        disabled={isVoting || isPending}
      >
        <ArrowDown className={`h-5 w-5 ${userVote === 'down' ? 'fill-current' : ''}`} />
      </Button>
    </div>
  );
}
