import { Product } from "@/types";
import { Button } from "@/components/Button";

interface Props {
  params: { id: string };
}

const products: Product[] = [
  { id: 1, title: "Laptop", price: 1200, description: "High-performance laptop with 16GB RAM.", image: "https://via.placeholder.com/300" },
  { id: 2, title: "Headphones", price: 200, description: "Noise-cancelling headphones for music lovers.", image: "https://via.placeholder.com/300" },
];

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.id === Number(params.id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={product.image} alt={product.title} className="rounded-lg w-80 h-80 object-cover" />
        <div>
          <h2 className="text-3xl font-bold">{product.title}</h2>
          <p className="text-gray-600 mt-2">{product.description}</p>
          <p className="text-2xl font-semibold mt-4">${product.price}</p>
          <Button>Buy Now</Button>
        </div>
      </div>
    </div>
  );
}
