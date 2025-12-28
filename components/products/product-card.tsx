import { Card } from "@/components/ui/card";
import Link  from "next/link";
interface Product{
    id: number;
    name: string;
    description: string;
    tags: string[];
    votes: number;
    isfeatured: boolean;
}
export default function ProductCard({ product }: { product: Product }) {
    return (
       < Link href={`/products/${product.id}`}>
        
        <Card>
            <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map((tag, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 text-sm font-medium mr-2 px-2.5 py-0.5 rounded">{tag}</span>
                    ))}
                </div>
                <div className="text-sm text-gray-500">Votes: {product.votes}</div>
            </div>
        </Card>
         </Link>
     
    );
}