"use client";
import { useState } from "react";
import { CartItem, Product } from "../types";
import { Button } from "@/components/Button";

const sampleProduct: Product = {
  id: 1,
  title: "Laptop",
  price: 1200,
  description: "High-performance laptop",
  image: "https://via.placeholder.com/300",
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([
    { product: sampleProduct, quantity: 1 },
  ]);

  const updateQuantity = (index: number, qty: number) => {
    const newCart = [...cart];
    newCart[index].quantity = qty;
    setCart(newCart);
  };

  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="container mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      {cart.map((item, idx) => (
        <div key={idx} className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md mb-4">
          <span>{item.product.title}</span>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => updateQuantity(idx, Number(e.target.value))}
            className="w-16 border rounded text-center"
          />
          <span>${item.product.price * item.quantity}</span>
        </div>
      ))}
      <p className="text-xl font-semibold">Total: ${total}</p>
      <Button>Checkout</Button>
    </div>
  );
}
