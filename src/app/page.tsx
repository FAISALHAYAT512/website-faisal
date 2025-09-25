import { ProductCard } from "@/components/ProductCard";
import { Product } from "@/types";

const featuredProducts: Product[] = [
  { 
    id: 1, 
    title: "Laptop", 
    price: 1200, 
    description: "High-performance laptop", 
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
  },
  { 
    id: 2, 
    title: "Headphones", 
    price: 200, 
    description: "Noise-cancelling headphones", 
    image: "headfhone.jpg" 
  },
  { 
    id: 3, 
    title: "Smartphone", 
    price: 800, 
    description: "Latest smartphone", 
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
  },
];

export default function HomePage() {
  return (
    <div className="container mx-auto text-center">
      {/* Hero Section */}
      <section className="bg-blue-100 rounded-2xl p-10 my-6">
        <h2 className="text-3xl font-bold">Welcome to MyShop</h2>
        <p className="text-gray-700 mt-2">Find the best products at affordable prices</p>
      </section>

      {/* Featured Products */}
      <section>
        <h3 className="text-2xl font-semibold mb-4">Featured Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
