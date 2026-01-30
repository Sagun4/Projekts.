import { notFound } from "next/navigation";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { getOrganizationApprovedProducts } from "@/lib/products/organization-products";
import ProductCard from "@/components/products/product-card";
import SectionHeader from "@/components/ui/common/sectionHeader";
import { Building2 } from "lucide-react";
import { Suspense } from "react";
import Image from "next/image";

function ProductsSkeleton() {
  return (
    <div className="grid-wrapper">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-64 animate-pulse bg-muted rounded-lg" />
      ))}
    </div>
  );
}

async function OrganizationProducts({ orgId }: { orgId: string }) {
  const products = await getOrganizationApprovedProducts(orgId);

  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground text-lg">
          No products have been submitted by this organization yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid-wrapper">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default async function OrganizationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: orgId } = await params;
  const { userId } = await auth();

  // Fetch organization details from Clerk
  let organization;
  try {
    const client = await clerkClient();
    organization = await client.organizations.getOrganization({ 
      organizationId: orgId 
    });
  } catch (error) {
    console.error("Error fetching organization:", error);
    notFound();
  }

  if (!organization) {
    notFound();
  }

  // Check if current user is a member
  let isMember = false;
  if (userId) {
    try {
      const client = await clerkClient();
      const memberships = await client.organizations.getOrganizationMembershipList({
        organizationId: orgId,
      });
      isMember = memberships.data.some(m => m.publicUserData?.userId === userId);
    } catch (error) {
      console.error("Error checking membership:", error);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="wrapper py-12">
        {/* Organization Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            {organization.imageUrl ? (
              <Image 
                src={organization.imageUrl} 
                alt={organization.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-lg object-cover"
              />
            ) : (
              <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold">{organization.name}</h1>
              {isMember && (
                <span className="text-sm text-muted-foreground">You are a member</span>
              )}
            </div>
          </div>
        </div>

        <SectionHeader
          title="Products"
          icon={Building2}
          description={`Products submitted by ${organization.name}`}
        />

        <Suspense fallback={<ProductsSkeleton />}>
          <OrganizationProducts orgId={orgId} />
        </Suspense>
      </div>
    </div>
  );
}
