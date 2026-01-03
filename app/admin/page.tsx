import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth/admin";
import { getAllProductsAdmin } from "@/lib/products/admin-actions";
import AdminProductCard from "@/components/admin/admin-product-card";
import SectionHeader from "@/components/ui/common/sectionHeader";
import { Shield } from "lucide-react";
import { Suspense } from "react";

export const dynamic = 'force-dynamic';

function ProductsSkeleton() {
  return (
    <div className="grid gap-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-48 animate-pulse bg-muted rounded-lg" />
      ))}
    </div>
  );
}

async function AdminProductsList() {
  const products = await getAllProductsAdmin();

  const pendingProducts = products.filter(p => p.status === "pending");
  const approvedProducts = products.filter(p => p.status === "approved");
  const rejectedProducts = products.filter(p => p.status === "rejected");

  return (
    <div className="space-y-8">
      {/* Pending Products */}
      {pendingProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            Pending Review 
            <span className="text-sm font-normal text-muted-foreground">
              ({pendingProducts.length})
            </span>
          </h2>
          <div className="grid gap-4">
            {pendingProducts.map((product) => (
              <AdminProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Approved Products */}
      {approvedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            Approved 
            <span className="text-sm font-normal text-muted-foreground">
              ({approvedProducts.length})
            </span>
          </h2>
          <div className="grid gap-4">
            {approvedProducts.map((product) => (
              <AdminProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Rejected Products */}
      {rejectedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            Rejected 
            <span className="text-sm font-normal text-muted-foreground">
              ({rejectedProducts.length})
            </span>
          </h2>
          <div className="grid gap-4">
            {rejectedProducts.map((product) => (
              <AdminProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {products.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No products to review.</p>
        </div>
      )}
    </div>
  );
}

export default async function AdminPage() {
  const admin = await isAdmin();

  if (!admin) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="wrapper py-12">
        <SectionHeader 
          title="Admin Dashboard"
          icon={Shield}
          description="Manage and moderate submitted products"
        />

        <Suspense fallback={<ProductsSkeleton />}>
          <AdminProductsList />
        </Suspense>
      </div>
    </div>
  );
}
