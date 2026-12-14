export interface PreviewTheme {
  id: string;
  canvasClass: string;
  accentClass: string;
  badgeClass: string;
  glowStyle: string;
}

const PREVIEW_THEMES: PreviewTheme[] = [
  {
    id: "vermilion",
    canvasClass:
      "from-orange-500/15 via-amber-500/10 to-rose-500/15 dark:from-orange-500/20 dark:via-amber-500/10 dark:to-rose-500/20",
    accentClass: "text-orange-600 dark:text-orange-400",
    badgeClass: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/25",
    glowStyle: "rgba(255, 77, 28, 0.22)",
  },
  {
    id: "indigo",
    canvasClass:
      "from-indigo-500/15 via-sky-500/10 to-violet-500/15 dark:from-indigo-500/20 dark:via-sky-500/10 dark:to-violet-500/20",
    accentClass: "text-indigo-600 dark:text-indigo-400",
    badgeClass: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
    glowStyle: "rgba(91, 108, 250, 0.22)",
  },
  {
    id: "emerald",
    canvasClass:
      "from-emerald-500/15 via-teal-500/10 to-cyan-500/15 dark:from-emerald-500/20 dark:via-teal-500/10 dark:to-cyan-500/20",
    accentClass: "text-emerald-600 dark:text-emerald-400",
    badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
    glowStyle: "rgba(16, 185, 129, 0.22)",
  },
  {
    id: "amber",
    canvasClass:
      "from-amber-500/15 via-yellow-500/10 to-orange-500/15 dark:from-amber-500/20 dark:via-yellow-500/10 dark:to-orange-500/20",
    accentClass: "text-amber-600 dark:text-amber-400",
    badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25",
    glowStyle: "rgba(245, 158, 11, 0.22)",
  },
  {
    id: "rose",
    canvasClass:
      "from-rose-500/15 via-pink-500/10 to-fuchsia-500/15 dark:from-rose-500/20 dark:via-pink-500/10 dark:to-fuchsia-500/20",
    accentClass: "text-rose-600 dark:text-rose-400",
    badgeClass: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25",
    glowStyle: "rgba(244, 63, 94, 0.22)",
  },
  {
    id: "cyan",
    canvasClass:
      "from-cyan-500/15 via-blue-500/10 to-indigo-500/15 dark:from-cyan-500/20 dark:via-blue-500/10 dark:to-indigo-500/20",
    accentClass: "text-cyan-600 dark:text-cyan-400",
    badgeClass: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/25",
    glowStyle: "rgba(6, 182, 212, 0.22)",
  },
  {
    id: "violet",
    canvasClass:
      "from-violet-500/15 via-purple-500/10 to-pink-500/15 dark:from-violet-500/20 dark:via-purple-500/10 dark:to-pink-500/20",
    accentClass: "text-violet-600 dark:text-violet-400",
    badgeClass: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/25",
    glowStyle: "rgba(139, 92, 246, 0.22)",
  },
  {
    id: "slate",
    canvasClass:
      "from-zinc-500/15 via-stone-500/10 to-neutral-500/15 dark:from-zinc-400/15 dark:via-stone-500/10 dark:to-neutral-500/15",
    accentClass: "text-zinc-700 dark:text-zinc-300",
    badgeClass: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/25",
    glowStyle: "rgba(113, 113, 122, 0.22)",
  },
];

/**
 * Extracts a clean display hostname from a website URL (without "www.").
 */
export function extractHostname(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    return parsed.hostname.replace(/^www\./i, "") || null;
  } catch {
    return null;
  }
}

/**
 * Ensures a user-entered website URL includes http:// or https://.
 */
export function normalizeWebsiteUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Converts a website/product name into a URL-safe lowercase slug.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Deterministic preview theme from a product slug or name.
 */
export function getPreviewTheme(seed: string): PreviewTheme {
  const normalized = seed || "projekts";
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return PREVIEW_THEMES[hash % PREVIEW_THEMES.length];
}

/**
 * Returns a Google favicon URL for real domains, or null for local/example placeholders.
 */
export function getFaviconUrl(hostname: string | null): string | null {
  if (!hostname) return null;
  const lower = hostname.toLowerCase();
  if (
    lower === "example.com" ||
    lower.endsWith(".example.com") ||
    lower === "localhost" ||
    lower.endsWith(".local")
  ) {
    return null;
  }
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(lower)}&sz=64`;
}
