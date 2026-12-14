"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Share2 } from "lucide-react";
import { toast } from "sonner";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy link");
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleCopy}
      className="w-full rounded-xl gap-2"
    >
      {copied ? (
        <>
          <Check className="size-4 text-emerald-500" />
          Copied Link
        </>
      ) : (
        <>
          <Share2 className="size-4" />
          Share Showcase Link
        </>
      )}
    </Button>
  );
}
