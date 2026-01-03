"use client";
import { useState } from "react";
import { useOrganization } from "@clerk/nextjs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Building2, User } from "lucide-react";
import { submitProduct } from "@/lib/products/product-actions";
import { useRouter } from "next/navigation";
import { productSchema } from "@/lib/products/product-validation";
import { toast } from "sonner";

export default function ProductSubmitForm() {
    const router = useRouter();
    const { organization } = useOrganization();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        tagline: "",
        description: "",
        websiteUrl: "",
        tags: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear field error when user starts typing
        if (fieldErrors[name]) {
            setFieldErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        setFieldErrors({});

        try {
            // Parse tags
            const tags = formData.tags
                .split(",")
                .map(tag => tag.trim())
                .filter(Boolean);

            // Client-side validation
            const validationResult = productSchema.safeParse({
                name: formData.name,
                slug: formData.slug,
                tagline: formData.tagline,
                description: formData.description || undefined,
                websiteUrl: formData.websiteUrl,
                tags: tags.length > 0 ? tags : undefined,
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
                setError("Please fix the errors below");
                toast.error("Validation Error", {
                    description: "Please fix the errors in the form",
                });
                setIsSubmitting(false);
                return;
            }

            const result = await submitProduct(validationResult.data);

            if (result.success) {
                // Reset form
                setFormData({
                    name: "",
                    slug: "",
                    tagline: "",
                    description: "",
                    websiteUrl: "",
                    tags: "",
                });
                toast.success("Product Submitted!", {
                    description: result.message || "Your product has been submitted for review.",
                });
                router.push("/");
            } else {
                setError(result.error || "An error occurred");
                toast.error("Submission Failed", {
                    description: result.error || "An error occurred while submitting your product.",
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
        } catch (error) {
            console.error("Error submitting product:", error);
            setError("An unexpected error occurred. Please try again.");
            toast.error("Error", {
                description: "An unexpected error occurred. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-xl sm:text-2xl">Submit Your Product</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                    Share your product with the community. All submissions will be reviewed before going live.
                </CardDescription>
                {organization && (
                    <div className="mt-4 p-3 rounded-lg bg-primary/10 flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-primary" />
                        <span className="text-sm">
                            Submitting as <strong>{organization.name}</strong>
                        </span>
                    </div>
                )}
                {!organization && (
                    <div className="mt-4 p-3 rounded-lg bg-muted flex items-center gap-2">
                        <User className="h-5 w-5" />
                        <span className="text-sm">
                            Submitting as personal account
                        </span>
                    </div>
                )}
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-xs sm:text-sm">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Product Name *</Label>
                        <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter product name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className={fieldErrors.name ? "border-destructive" : ""}
                        />
                        {fieldErrors.name && (
                            <p className="text-xs text-destructive">{fieldErrors.name}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="slug">URL Slug *</Label>
                        <Input
                            id="slug"
                            name="slug"
                            type="text"
                            placeholder="product-url-slug"
                            value={formData.slug}
                            onChange={handleChange}
                            pattern="[a-z0-9-]+"
                            required
                            className={fieldErrors.slug ? "border-destructive" : ""}
                        />
                        {fieldErrors.slug ? (
                            <p className="text-xs text-destructive">{fieldErrors.slug}</p>
                        ) : (
                            <p className="text-xs text-muted-foreground">
                                Lowercase letters, numbers, and hyphens only
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="tagline">Tagline *</Label>
                        <Input
                            id="tagline"
                            name="tagline"
                            type="text"
                            placeholder="A short, catchy description"
                            value={formData.tagline}
                            onChange={handleChange}
                            maxLength={200}
                            required
                            className={fieldErrors.tagline ? "border-destructive" : ""}
                        />
                        {fieldErrors.tagline ? (
                            <p className="text-xs text-destructive">{fieldErrors.tagline}</p>
                        ) : (
                            <p className="text-xs text-muted-foreground">
                                {formData.tagline.length}/200 characters
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            placeholder="Tell us more about your product..."
                            value={formData.description}
                            onChange={handleChange}
                            rows={5}
                            className={fieldErrors.description ? "border-destructive" : ""}
                        />
                        {fieldErrors.description && (
                            <p className="text-xs text-destructive">{fieldErrors.description}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="websiteUrl">Website URL *</Label>
                        <Input
                            id="websiteUrl"
                            name="websiteUrl"
                            type="url"
                            placeholder="https://example.com"
                            value={formData.websiteUrl}
                            onChange={handleChange}
                            required
                            className={fieldErrors.websiteUrl ? "border-destructive" : ""}
                        />
                        {fieldErrors.websiteUrl && (
                            <p className="text-xs text-destructive">{fieldErrors.websiteUrl}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="tags">Tags</Label>
                        <Input
                            id="tags"
                            name="tags"
                            type="text"
                            placeholder="AI, Productivity, SaaS (comma separated)"
                            value={formData.tags}
                            onChange={handleChange}
                            className={fieldErrors.tags ? "border-destructive" : ""}
                        />
                        {fieldErrors.tags ? (
                            <p className="text-xs text-destructive">{fieldErrors.tags}</p>
                        ) : (
                            <p className="text-xs text-muted-foreground">
                                Separate tags with commas (max 10)
                            </p>
                        )}
                    </div>

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            "Submit Product"
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}