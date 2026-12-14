"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { ArrowBigUp, ArrowBigDown } from "lucide-react";
import { upvoteProduct, downvoteProduct } from "@/lib/products/product-actions";
import { toast } from "sonner";
import type { VoteButtonProps } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Reddit/Product Hunt style upvote & downvote control with true optimistic UI,
 * instant feedback, auth guard, and click-propagation control for cards.
 */
export default function VoteButton({
  productId,
  initialVoteCount,
  initialUserVote,
  variant = "pill",
  stopPropagation = true,
}: VoteButtonProps) {
  const { isSignedIn } = useAuth();
  const [voteCount, setVoteCount] = useState(initialVoteCount);
  const [userVote, setUserVote] = useState<string | null>(
    initialUserVote ?? null
  );
  const [isPending, setIsPending] = useState(false);
  const [popping, setPopping] = useState(false);

  // Sync if parent server props update (e.g., after router.refresh)
  useEffect(() => {
    setVoteCount(initialVoteCount);
    setUserVote(initialUserVote ?? null);
  }, [initialVoteCount, initialUserVote]);

  const triggerPop = () => {
    setPopping(true);
    setTimeout(() => setPopping(false), 280);
  };

  const handleVote = async (
    e: React.MouseEvent<HTMLButtonElement>,
    direction: "up" | "down"
  ) => {
    if (stopPropagation) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!isSignedIn) {
      toast.info("Sign in to vote", {
        description:
          "Sign in or create an account to upvote and downvote websites.",
      });
      return;
    }

    if (isPending) return;

    const prevCount = voteCount;
    const prevVote = userVote;

    let delta = 0;
    let nextVote: "up" | "down" | null = direction;

    if (prevVote === direction) {
      delta = direction === "up" ? -1 : 1;
      nextVote = null;
    } else if (prevVote === null) {
      delta = direction === "up" ? 1 : -1;
    } else {
      delta = direction === "up" ? 2 : -2;
    }

    setVoteCount(prevCount + delta);
    setUserVote(nextVote);
    triggerPop();
    setIsPending(true);

    try {
      const action = direction === "up" ? upvoteProduct : downvoteProduct;
      const result = await action(productId);

      if (result.success && result.newVoteCount !== undefined) {
        setVoteCount(result.newVoteCount);
        setUserVote(result.userVote ?? null);
      } else {
        setVoteCount(prevCount);
        setUserVote(prevVote);
        toast.error("Vote Failed", {
          description: result.error || "Unable to register your vote.",
        });
      }
    } catch (error) {
      console.error("[VoteButton] Error voting:", error);
      setVoteCount(prevCount);
      setUserVote(prevVote);
      toast.error("Error", {
        description: "An error occurred while voting. Please try again.",
      });
    } finally {
      setIsPending(false);
    }
  };

  const isUpvoted = userVote === "up";
  const isDownvoted = userVote === "down";

  if (variant === "vertical") {
    return (
      <div
        className={cn(
          "inline-flex flex-col items-center justify-center rounded-xl border px-2 py-2 gap-1 transition-colors select-none",
          isUpvoted
            ? "border-upvote/30 bg-upvote/10"
            : isDownvoted
              ? "border-downvote/30 bg-downvote/10"
              : "border-border bg-surface-elevated/80"
        )}
        onClick={
          stopPropagation
            ? (e) => {
                e.preventDefault();
                e.stopPropagation();
              }
            : undefined
        }
      >
        <button
          type="button"
          onClick={(e) => handleVote(e, "up")}
          disabled={isPending}
          aria-label={isUpvoted ? "Remove upvote" : "Upvote website"}
          aria-pressed={isUpvoted}
          className={cn(
            "p-1 rounded-lg transition-all cursor-pointer disabled:opacity-60",
            isUpvoted
              ? "text-upvote bg-upvote/15"
              : "text-muted-foreground hover:text-upvote hover:bg-upvote/10"
          )}
        >
          <ArrowBigUp
            className={cn("size-5 transition-transform", isUpvoted && "fill-current scale-105")}
          />
        </button>

        <span
          className={cn(
            "font-mono tabular-nums text-sm font-bold leading-none py-0.5 min-w-[2ch] text-center",
            popping && "vote-pop",
            isUpvoted
              ? "text-upvote"
              : isDownvoted
                ? "text-downvote"
                : "text-foreground"
          )}
        >
          {voteCount}
        </span>

        <button
          type="button"
          onClick={(e) => handleVote(e, "down")}
          disabled={isPending}
          aria-label={isDownvoted ? "Remove downvote" : "Downvote website"}
          aria-pressed={isDownvoted}
          className={cn(
            "p-1 rounded-lg transition-all cursor-pointer disabled:opacity-60",
            isDownvoted
              ? "text-downvote bg-downvote/15"
              : "text-muted-foreground hover:text-downvote hover:bg-downvote/10"
          )}
        >
          <ArrowBigDown
            className={cn("size-5 transition-transform", isDownvoted && "fill-current scale-105")}
          />
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 gap-0.5 transition-colors select-none",
        isUpvoted
          ? "border-upvote/35 bg-upvote/10"
          : isDownvoted
            ? "border-downvote/35 bg-downvote/10"
            : "border-border bg-surface-elevated"
      )}
      onClick={
        stopPropagation
          ? (e) => {
              e.preventDefault();
              e.stopPropagation();
            }
          : undefined
      }
    >
      <button
        type="button"
        onClick={(e) => handleVote(e, "up")}
        disabled={isPending}
        aria-label={isUpvoted ? "Remove upvote" : "Upvote website"}
        aria-pressed={isUpvoted}
        className={cn(
          "inline-flex items-center justify-center rounded-full size-7 transition-all cursor-pointer disabled:opacity-60",
          isUpvoted
            ? "bg-upvote text-upvote-foreground shadow-xs"
            : "text-muted-foreground hover:text-upvote hover:bg-upvote/10"
        )}
      >
        <ArrowBigUp
          className={cn("size-4", isUpvoted && "fill-current")}
        />
      </button>

      <span
        className={cn(
          "font-mono tabular-nums text-xs font-bold px-1.5 min-w-[2.25ch] text-center",
          popping && "vote-pop",
          isUpvoted
            ? "text-upvote"
            : isDownvoted
              ? "text-downvote"
              : "text-foreground"
        )}
      >
        {voteCount}
      </span>

      <button
        type="button"
        onClick={(e) => handleVote(e, "down")}
        disabled={isPending}
        aria-label={isDownvoted ? "Remove downvote" : "Downvote website"}
        aria-pressed={isDownvoted}
        className={cn(
          "inline-flex items-center justify-center rounded-full size-7 transition-all cursor-pointer disabled:opacity-60",
          isDownvoted
            ? "bg-downvote text-downvote-foreground shadow-xs"
            : "text-muted-foreground hover:text-downvote hover:bg-downvote/10"
        )}
      >
        <ArrowBigDown
          className={cn("size-4", isDownvoted && "fill-current")}
        />
      </button>
    </div>
  );
}
