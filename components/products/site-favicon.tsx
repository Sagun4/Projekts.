"use client";

import { useState } from "react";
import { getFaviconUrl, getPreviewTheme } from "@/lib/site-preview";
import { cn } from "@/lib/utils";

interface SiteFaviconProps {
  name: string;
  slug: string;
  hostname: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "size-8 text-xs rounded-lg",
  md: "size-11 text-base rounded-xl",
  lg: "size-14 text-xl rounded-2xl",
};

const IMG_SIZE_CLASSES = {
  sm: "size-4",
  md: "size-6",
  lg: "size-8",
};

export default function SiteFavicon({
  name,
  slug,
  hostname,
  size = "md",
  className,
}: SiteFaviconProps) {
  const [failed, setFailed] = useState(false);
  const faviconUrl = getFaviconUrl(hostname);
  const theme = getPreviewTheme(slug || name);
  const monogram = (name.trim().charAt(0) || "P").toUpperCase();

  return (
    <div
      className={cn(
        "shrink-0 border border-border/80 bg-card/90 backdrop-blur-md shadow-sm flex items-center justify-center font-display font-bold select-none overflow-hidden",
        SIZE_CLASSES[size],
        className
      )}
    >
      {faviconUrl && !failed ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={faviconUrl}
          alt={`${name} icon`}
          className={cn("object-contain rounded-sm", IMG_SIZE_CLASSES[size])}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={cn("font-display font-extrabold", theme.accentClass)}>
          {monogram}
        </span>
      )}
    </div>
  );
}
