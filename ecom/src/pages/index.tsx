// src/App.jsx
import React from "react";


const products = [
  { id: 1, name: "Nike Shoes", price: "₹3,499", img: "https://via.placeholder.com/150" },
  { id: 2, name: "Smart Watch", price: "₹2,199", img: "https://via.placeholder.com/150" },
  { id: 3, name: "T-Shirt", price: "₹999", img: "https://via.placeholder.com/150" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow p-4 flex justify-between">
        <h1 className="font-bold text-xl">ShopNow</h1>
        <button className="bg-black text-white px-4 py-1 rounded">Cart</button>
      </nav>

      <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <img src={p.img} alt={p.name} className="w-full rounded" />
            <h2 className="text-lg font-semibold mt-2">{p.name}</h2>
            <p className="text-gray-700">{p.price}</p>
            <button className="mt-3 bg-blue-500 text-white px-3 py-1 rounded w-full">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
