import ProductSubmitForm from "@/components/products/productsubmitform";
import SectionHeader from "@/components/ui/common/sectionHeader";
import { SendIcon } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function Page() {
    return (
        <section className="py-12 sm:py-16 md:py-20">
            <div className="wrapper">
                <SectionHeader 
                    title="Submit Your Product" 
                    icon={SendIcon} 
                    description="Share your creation with our community" 
                />
                <div className="mt-8">
                    <ProductSubmitForm />
                </div>
            </div>
        </section>
    );
}