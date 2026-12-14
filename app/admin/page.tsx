import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Shield } from "lucide-react";
import { isAdmin } from "@/lib/auth/admin";
import { getAllProductsAdmin } from "@/lib/products/admin-actions";
import AdminDashboard from "@/components/admin/admin-dashboard";
import SectionHeader from "@/components/ui/common/sectionHeader";

export const dynamic = "force-dynamic";

function ProductsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 animate-pulse bg-muted rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-44 animate-pulse bg-muted rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

async function AdminProductsList() {
  const products = await getAllProductsAdmin();
  return <AdminDashboard products={products} />;
}

export default async function AdminPage() {
  const admin = await isAdmin();

  if (!admin) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/70 bg-surface-elevated/40 py-10 sm:py-12">
        <div className="wrapper">
          <SectionHeader
            eyebrow="Moderation"
            title="Admin Dashboard"
            icon={Shield}
            description="Review pending submissions, approve live websites, and manage the directory"
          />
        </div>
      </div>

      <div className="wrapper py-8 sm:py-10">
        <Suspense fallback={<ProductsSkeleton />}>
          <AdminProductsList />
        </Suspense>
      </div>
    </div>
  );
}
