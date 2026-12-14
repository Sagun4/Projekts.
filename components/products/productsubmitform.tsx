"use client";

import { useState } from "react";
import Link from "next/link";
import { useOrganization } from "@clerk/nextjs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Loader2,
  Building2,
  User,
  Globe,
  Plus,
  X,
  CheckCircle2,
  ArrowUpRight,
  ArrowBigUp,
  ArrowBigDown,
  RotateCcw,
} from "lucide-react";
import { submitProduct } from "@/lib/products/product-actions";
import { productSchema } from "@/lib/products/product-validation";
import {
  extractHostname,
  getPreviewTheme,
  normalizeWebsiteUrl,
  slugify,
} from "@/lib/site-preview";
import SiteFavicon from "./site-favicon";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const SUGGESTED_TAGS = [
  "AI",
  "Design",
  "SaaS",
  "Developer Tools",
  "Productivity",
  "Portfolio",
  "Open Source",
  "Marketing",
];

export default function ProductSubmitForm() {
  const { organization } = useOrganization();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSlugEdited, setIsSlugEdited] = useState(false);
  const [submittedSlug, setSubmittedSlug] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const clearFieldError = (field: string) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleNameChange = (value: string) => {
    setName(value);
    clearFieldError("name");
    if (!isSlugEdited) {
      setSlug(slugify(value));
      clearFieldError("slug");
    }
  };

  const handleSlugChange = (value: string) => {
    setIsSlugEdited(true);
    setSlug(value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
    clearFieldError("slug");
  };

  const addTag = (raw: string) => {
    const cleaned = raw.trim().replace(/,$/, "");
    if (!cleaned) return;
    if (tags.length >= 10) {
      toast.info("Maximum 10 tags allowed");
      return;
    }
    if (tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setTagInput("");
      return;
    }
    setTags((prev) => [...prev, cleaned]);
    setTagInput("");
    clearFieldError("tags");
  };

  const removeTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    } else if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  const handleUrlBlur = () => {
    if (websiteUrl.trim()) {
      setWebsiteUrl(normalizeWebsiteUrl(websiteUrl));
    }
  };

  const resetForm = () => {
    setName("");
    setSlug("");
    setTagline("");
    setDescription("");
    setWebsiteUrl("");
    setTags([]);
    setTagInput("");
    setIsSlugEdited(false);
    setError(null);
    setFieldErrors({});
    setSubmittedSlug(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const finalUrl = normalizeWebsiteUrl(websiteUrl);
      if (finalUrl !== websiteUrl) {
        setWebsiteUrl(finalUrl);
      }

      const pendingTag = tagInput.trim().replace(/,$/, "");
      const finalTags =
        pendingTag &&
        tags.length < 10 &&
        !tags.some((t) => t.toLowerCase() === pendingTag.toLowerCase())
          ? [...tags, pendingTag]
          : tags;

      const validationResult = productSchema.safeParse({
        name: name.trim(),
        slug: slug.trim(),
        tagline: tagline.trim(),
        description: description.trim() || undefined,
        websiteUrl: finalUrl,
        tags: finalTags.length > 0 ? finalTags : undefined,
      });

      if (!validationResult.success) {
        const errors = validationResult.error.flatten().fieldErrors;
        const formattedErrors: Record<string, string> = {};
        Object.entries(errors).forEach(([key, value]) => {
          if (value && value.length > 0) {
            formattedErrors[key] = value[0];
          }
        });
        setFieldErrors(formattedErrors);
        setError("Please fix the highlighted fields below.");
        toast.error("Validation Error", {
          description: "Please fix the errors in the form.",
        });
        setIsSubmitting(false);
        return;
      }

      const result = await submitProduct(validationResult.data);

      if (result.success) {
        toast.success("Website Submitted!", {
          description:
            result.message || "Your website has been submitted for review.",
        });
        setSubmittedSlug(result.slug || validationResult.data.slug);
      } else {
        setError(result.error || "An error occurred");
        toast.error("Submission Failed", {
          description:
            result.error || "An error occurred while submitting your website.",
        });
        if (result.fieldErrors) {
          const formattedErrors: Record<string, string> = {};
          Object.entries(result.fieldErrors).forEach(([key, value]) => {
            if (value && value.length > 0) {
              formattedErrors[key] = value[0];
            }
          });
          setFieldErrors(formattedErrors);
        }
      }
    } catch (err) {
      console.error("Error submitting product:", err);
      setError("An unexpected error occurred. Please try again.");
      toast.error("Error", {
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedSlug) {
    return (
      <Card className="max-w-xl mx-auto rounded-3xl border-border p-6 sm:p-8 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mx-auto mb-5">
          <CheckCircle2 className="size-8" />
        </div>
        <h2 className="font-display text-2xl font-extrabold mb-2">
          Website Submitted for Review!
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          Thanks for contributing to Projekts. An admin will review your
          submission shortly before it appears in the public showcase.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="rounded-full">
            <Link href={`/products/${submittedSlug}`}>
              View Submission Page
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={resetForm}
            className="rounded-full"
          >
            Submit Another Website
          </Button>
          <Button asChild variant="ghost" className="rounded-full">
            <Link href="/explore">Explore Showcase</Link>
          </Button>
        </div>
      </Card>
    );
  }

  const previewHostname = extractHostname(websiteUrl);
  const previewTheme = getPreviewTheme(slug || name || "preview");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Form Column */}
      <Card className="lg:col-span-7 rounded-3xl border-border">
        <CardHeader className="p-5 sm:p-7 pb-4">
          <CardTitle className="font-display text-xl sm:text-2xl font-bold">
            Website Details
          </CardTitle>
          <CardDescription>
            Provide accurate details so visitors can quickly understand what
            your website does.
          </CardDescription>

          {organization ? (
            <div className="mt-3 p-3 rounded-xl bg-primary/10 border border-primary/20 flex items-center gap-2.5">
              <Building2 className="size-4 text-primary shrink-0" />
              <span className="text-xs sm:text-sm">
                Submitting as <strong>{organization.name}</strong>
              </span>
            </div>
          ) : (
            <div className="mt-3 p-3 rounded-xl bg-surface-elevated border border-border flex items-center gap-2.5">
              <User className="size-4 text-muted-foreground shrink-0" />
              <span className="text-xs sm:text-sm text-muted-foreground">
                Submitting from your personal account
              </span>
            </div>
          )}
        </CardHeader>

        <CardContent className="p-5 sm:p-7 pt-2">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-destructive/10 border border-destructive/25 text-destructive text-xs sm:text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Website Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g. Linear, Raycast, CodeSnap"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  required
                  className={cn(
                    "h-10 rounded-xl",
                    fieldErrors.name && "border-destructive"
                  )}
                />
                {fieldErrors.name && (
                  <p className="text-xs text-destructive">{fieldErrors.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="slug">URL Slug *</Label>
                  {isSlugEdited && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsSlugEdited(false);
                        setSlug(slugify(name));
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline cursor-pointer"
                    >
                      <RotateCcw className="size-3" />
                      Auto
                    </button>
                  )}
                </div>
                <Input
                  id="slug"
                  name="slug"
                  type="text"
                  placeholder="my-awesome-site"
                  value={slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  pattern="[a-z0-9-]+"
                  required
                  className={cn(
                    "h-10 rounded-xl font-mono text-sm",
                    fieldErrors.slug && "border-destructive"
                  )}
                />
                {fieldErrors.slug ? (
                  <p className="text-xs text-destructive">{fieldErrors.slug}</p>
                ) : (
                  <p className="text-[11px] text-muted-foreground">
                    projekts.site/products/{slug || "slug"}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="websiteUrl">Website URL *</Label>
              <Input
                id="websiteUrl"
                name="websiteUrl"
                type="text"
                inputMode="url"
                placeholder="https://yourwebsite.com"
                value={websiteUrl}
                onChange={(e) => {
                  setWebsiteUrl(e.target.value);
                  clearFieldError("websiteUrl");
                }}
                onBlur={handleUrlBlur}
                required
                className={cn(
                  "h-10 rounded-xl font-mono text-sm",
                  fieldErrors.websiteUrl && "border-destructive"
                )}
              />
              {fieldErrors.websiteUrl && (
                <p className="text-xs text-destructive">
                  {fieldErrors.websiteUrl}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="tagline">One-line Tagline *</Label>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {tagline.length}/200
                </span>
              </div>
              <Input
                id="tagline"
                name="tagline"
                type="text"
                placeholder="A crisp pitch explaining what your website offers"
                value={tagline}
                onChange={(e) => {
                  setTagline(e.target.value);
                  clearFieldError("tagline");
                }}
                maxLength={200}
                required
                className={cn(
                  "h-10 rounded-xl",
                  fieldErrors.tagline && "border-destructive"
                )}
              />
              {fieldErrors.tagline && (
                <p className="text-xs text-destructive">
                  {fieldErrors.tagline}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="What makes this website standout? Share key features, tech stack, or design story..."
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  clearFieldError("description");
                }}
                rows={4}
                className={cn(
                  "rounded-xl",
                  fieldErrors.description && "border-destructive"
                )}
              />
              {fieldErrors.description && (
                <p className="text-xs text-destructive">
                  {fieldErrors.description}
                </p>
              )}
            </div>

            {/* Interactive Tag Chip Input */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="tags-input">Tags (up to 10)</Label>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {tags.length}/10
                </span>
              </div>

              <div className="flex gap-2">
                <Input
                  id="tags-input"
                  type="text"
                  placeholder="Type a tag and press Enter..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleTagKeyDown}
                  className="h-10 rounded-xl"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => addTag(tagInput)}
                  className="h-10 rounded-xl shrink-0"
                >
                  <Plus className="size-4" />
                  Add
                </Button>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-primary/10 border border-primary/25 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove ${tag}`}
                        className="hover:text-foreground cursor-pointer"
                      >
                        <X className="size-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-muted-foreground mr-1">
                  Quick add:
                </span>
                {SUGGESTED_TAGS.filter(
                  (t) => !tags.some((x) => x.toLowerCase() === t.toLowerCase())
                ).map((suggested) => (
                  <button
                    key={suggested}
                    type="button"
                    onClick={() => addTag(suggested)}
                    className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-pointer"
                  >
                    + {suggested}
                  </button>
                ))}
              </div>

              {fieldErrors.tags && (
                <p className="text-xs text-destructive">{fieldErrors.tags}</p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full rounded-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Submitting Website...
                </>
              ) : (
                "Submit Website for Review"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Live Preview Sidebar */}
      <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Live Card Preview
          </span>
          <span className="text-[11px] text-muted-foreground">
            Updates as you type
          </span>
        </div>

        <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
          <div className="flex items-center justify-between gap-2 bg-surface-elevated/90 px-3.5 py-2 border-b border-border/60">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-foreground/20" />
              <span className="size-2 rounded-full bg-foreground/20" />
              <span className="size-2 rounded-full bg-foreground/20" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-background/80 border border-border/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground truncate max-w-[200px]">
              <Globe className="size-2.5 shrink-0 opacity-70" />
              <span className="truncate">
                {previewHostname || `${slug || "your-site"}.com`}
              </span>
            </span>
            <span className="w-6" aria-hidden="true" />
          </div>

          <div
            className={cn(
              "relative h-36 w-full overflow-hidden bg-linear-to-br p-5 flex items-center justify-center",
              previewTheme.canvasClass
            )}
          >
            <div className="absolute inset-0 bg-dot-grid opacity-60" />
            <div className="relative flex flex-col items-center gap-2.5">
              <SiteFavicon
                name={name || "Projekts"}
                slug={slug || "preview"}
                hostname={previewHostname}
                size="lg"
              />
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider",
                  previewTheme.badgeClass
                )}
              >
                {tags[0] || "Showcase"}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold tracking-tight text-foreground line-clamp-1">
                {name.trim() || "Your Website Name"}
              </h3>
              <p className="text-xs font-medium text-muted-foreground line-clamp-1">
                {tagline.trim() || "Your concise one-line pitch appears here"}
              </p>
            </div>
            <p className="text-sm text-muted-foreground/90 line-clamp-2 leading-relaxed">
              {description.trim() ||
                "Add a short description to help the community understand why your website stands out."}
            </p>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-border/70 bg-surface-elevated/50 px-4 py-2.5">
            <div className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-1.5 py-0.5 gap-1 text-muted-foreground">
              <ArrowBigUp className="size-4 text-upvote" />
              <span className="font-mono text-xs font-bold text-foreground px-1">
                0
              </span>
              <ArrowBigDown className="size-4" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-foreground">
              Visit
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </article>
      </aside>
    </div>
  );
}
