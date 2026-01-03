import ProductSubmitForm from "@/components/products/productsubmitform";
import SectionHeader from "@/components/ui/common/sectionHeader";
import { StarsIcon } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function Page() {
    return (
        <section className="py-20 bg-muted/dark">
        <div className="wrapper">
        <SectionHeader title="Submit Page" icon={StarsIcon} description="welcome to submit page" />
       
         <div>
        <ProductSubmitForm />
         </div>
           </div>
           </section>
    );
}