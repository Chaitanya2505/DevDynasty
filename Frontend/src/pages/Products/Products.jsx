import React, { useState } from 'react';
import cupImg from "../../assets/images/products/cup.png"; // Ensure these paths exist
import bowlImg from "../../assets/images/products/bowl.png";
import plateImg from "../../assets/images/products/plate.png";

// Mock Data
const PRODUCTS = [
  { id: 1, name: "Kuro Tea Cup", category: "Tea", price: "$45", image: cupImg },
  { id: 2, name: "Suna Clay Bowl", category: "Dining", price: "$65", image: bowlImg },
  { id: 3, name: "Ishi Stone Plate", category: "Dining", price: "$55", image: plateImg },
  { id: 4, name: "Zen Vase", category: "Decor", price: "$120", image: cupImg },
  { id: 5, name: "Matcha Whisk Set", category: "Tea", price: "$85", image: bowlImg },
  { id: 6, name: "Serving Platter", category: "Dining", price: "$140", image: plateImg },
];

const FILTERS = ["All", "Tea", "Dining", "Decor"];

export default function Products() {
  const [filter, setFilter] = useState("All");

  const filteredProducts = filter === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-[#EDD8B4] pt-32 pb-20 px-6 md:px-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 animate-fade-up">
        <div>
          <h1 className="text-xs font-bold tracking-[0.45em] text-[#442D1C] mb-4">
            COLLECTION
          </h1>
          <h2 className="text-4xl md:text-5xl font-serif text-[#442D1C]">
            Objects for Living
          </h2>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex gap-8 mt-8 md:mt-0">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-sm tracking-widest uppercase transition-all duration-300 
                ${filter === f ? "text-[#442D1C] border-b border-[#442D1C]" : "text-[#442D1C]/50 hover:text-[#442D1C]"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {filteredProducts.map((product, index) => (
          <div 
            key={product.id} 
            className="group cursor-pointer animate-fade-up"
            style={{ animationDelay: `${index * 100}ms` }} 
          >
            {/* Image Container */}
            <div className="relative overflow-hidden mb-6 aspect-[4/5] bg-[#442D1C]/5">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              {/* Overlay Button */}
              <div className="absolute inset-0 bg-[#442D1C]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="bg-[#EDD8B4] text-[#442D1C] px-6 py-3 text-xs tracking-widest uppercase">
                  View Details
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="flex justify-between items-baseline border-t border-[#442D1C]/20 pt-4">
              <div>
                <h3 className="text-lg text-[#442D1C] font-serif mb-1">{product.name}</h3>
                <p className="text-xs text-[#442D1C]/60 uppercase tracking-wider">{product.category}</p>
              </div>
              <span className="text-[#442D1C] font-medium">{product.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}