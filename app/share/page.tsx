import ProductSubmitForm from "@/components/products/productsubmitform";
import SectionHeader from "@/components/ui/common/sectionHeader";
import { SendIcon } from "lucide-react";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/70 bg-surface-elevated/40 py-10 sm:py-12">
        <div className="wrapper">
          <SectionHeader
            eyebrow="Submit"
            title="Submit a Website"
            icon={SendIcon}
            description="Share your website or web app with the community. Once approved, anyone can discover and vote on it."
          />
        </div>
      </div>

      <section className="py-10 sm:py-12">
        <div className="wrapper">
          <ProductSubmitForm />
        </div>
      </section>
    </div>
  );
}
