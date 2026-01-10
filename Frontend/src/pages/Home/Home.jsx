import React from 'react';
import { useNavigate } from 'react-router-dom'; // <--- Using this for reliable navigation
import heroImage from "../../assets/images/home/hero.png";
import ClayWheel from "../../components/common/ClayWheel"; 
import useParallax from "../../hooks/useParallax"; 
import ScrollIndicator from "../../components/common/ScrollIndicator"; 

// Product Images
import cupImg from "../../assets/images/products/cup.png";
import bowlImg from "../../assets/images/products/bowl.png";
import plateImg from "../../assets/images/products/plate.png";
import workshopImg from "../../assets/images/workshops/teaser.png";

export default function Home() {
  const offset = useParallax(0.15);
  const navigate = useNavigate(); // Hook for navigation

  const products = [
    { image: cupImg, title: "Tea Cup", kanji: "茶" },
    { image: bowlImg, title: "Clay Bowl", kanji: "器" },
    { image: plateImg, title: "Stone Plate", kanji: "皿" },
  ];

  return (
    <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-[#EDD8B4]">

      {/* --- HERO SECTION --- */}
      <section id="hero" className="relative h-screen snap-start flex items-end overflow-hidden">
        
        {/* 1. Background Layers (All set to pointer-events-none) */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url(${heroImage})`,
            transform: `translateY(${offset}px)`,
          }}
        />
        <div className="absolute inset-0 bg-[#442D1C]/30 pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[url('/textures/washi.png')]" />

        {/* 2. ClayWheel (Set to pointer-events-none so it doesn't block clicks) */}
        <div className="pointer-events-none z-10">
            <ClayWheel />
        </div>

        {/* 3. The Button Container (High Z-Index + Pointer Events Auto) */}
        <div className="relative z-40 ml-6 md:ml-24 mb-28 pointer-events-auto">
            <button 
              onClick={() => navigate('/shop')} 
              className="px-10 py-4 border border-[#EDD8B4] text-[#EDD8B4]
              text-xs uppercase tracking-[0.35em]
              bg-transparent cursor-pointer
              hover:bg-[#EDD8B4] hover:text-[#442D1C]
              transition-all duration-500"
            >
              Explore Collection
            </button>
        </div>
      </section>

      {/* --- PRODUCTS TEASER --- */}
      <section id="products" className="snap-start min-h-screen bg-[#EDD8B4] px-8 md:px-16 py-32 relative">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('/textures/washi.png')]" />

        <div className="relative max-w-7xl mx-auto z-10">
          <div className="flex justify-between items-end mb-24">
            <h2 className="font-serif text-base tracking-[0.45em] text-[#442D1C]">
              器 — VESSELS
            </h2>
            <button 
                onClick={() => navigate('/shop')}
                className="text-xs tracking-widest text-[#442D1C] border-b border-[#442D1C] pb-1 hover:opacity-50 transition-opacity cursor-pointer"
            >
              VIEW ALL
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-28">
            {products.map((p, i) => (
              <div 
                key={i} 
                onClick={() => navigate('/shop')}
                className="group block cursor-pointer"
              >
                <div className="relative">
                  <img src={p.image} alt={p.title}
                    className="w-full mb-6 transition-transform duration-500 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 flex items-center justify-center
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-6xl text-[#442D1C]/30">{p.kanji}</span>
                  </div>
                </div>
                <p className="text-sm tracking-widest text-[#442D1C] opacity-75">
                  {p.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- STORY SECTION --- */}
      <section id="story" className="snap-start min-h-screen bg-[#442D1C] flex items-center px-8 md:px-16 relative">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[url('/textures/washi.png')]" />
        <div className="relative max-w-5xl mx-auto z-10">
          <p className="text-sm tracking-[0.45em] text-[#EDD8B4] mb-12 font-serif">
            物語 — STORY
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-[#EDD8B4] mb-12">
            The beauty of clay lies in imperfection.
          </h2>
          <p className="text-[#EDD8B4]/75 text-lg max-w-3xl">
            Each vessel carries the trace of hands, fire, and time.
          </p>
        </div>
      </section>

      {/* --- WORKSHOPS TEASER --- */}
      <section id="workshops" className="snap-start min-h-screen bg-[#EDD8B4] flex items-center px-8 md:px-16 relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10">
          <img src={workshopImg} alt="Workshop"
            className="h-[420px] w-full object-cover" />
          <div>
            <p className="text-xs tracking-[0.45em] text-[#442D1C] mb-6 font-serif">
              体験 — EXPERIENCE
            </p>
            <h3 className="text-4xl text-[#442D1C] mb-6">
              Clay. Breath. Stillness.
            </h3>
            <p className="text-[#442D1C]/70 mb-10">
              Guided pottery workshops rooted in patience.
            </p>
            
            <button 
                onClick={() => navigate('/workshops')}
                className="px-8 py-3 border border-[#442D1C] text-[#442D1C] text-xs uppercase tracking-widest hover:bg-[#442D1C] hover:text-[#EDD8B4] transition-all duration-500 cursor-pointer"
            >
                Book A Session
            </button>
          </div>
        </div>
      </section>

      <ScrollIndicator />

    </main>
  );
}