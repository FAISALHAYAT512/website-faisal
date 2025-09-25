import { Product } from "@/types";
import Link from "next/link";
import { Button } from "./Button";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
      <img src={product.image} alt={product.title} className="rounded-lg h-40 w-full object-cover" />
      <h3 className="mt-3 font-semibold text-lg">{product.title}</h3>
      <p className="text-gray-600">${product.price}</p>
      <div className="flex justify-between mt-3">
        <Link href={`/products/${product.id}`} className="text-blue-600 hover:underline">
          View
        </Link>
        <Button>Add to Cart</Button>
      </div>
    </div>
  );
}
