import React from 'react';
// Reusing existing images as placeholders for the studio interior
import studioHero from "../../assets/images/home/hero.png"; 
import studioDetail from "../../assets/images/workshops/teaser.png"; 

export default function Studio() {
  const FACILITIES = [
    { name: "Shimpo Wheels", count: "08" },
    { name: "Gas Cone 10 Kiln", count: "01" },
    { name: "Electric Skutt Kilns", count: "02" },
    { name: "Slab Roller", count: "01" },
    { name: "Glaze Laboratory", count: "Full" },
    { name: "Drying Shelves", count: "Unlimited" },
  ];

  return (
    <div className="min-h-screen bg-[#EDD8B4] pt-32 pb-20 px-6 md:px-20 text-[#442D1C]">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row gap-16 mb-20 animate-fade-up">
            <div className="md:w-1/2">
                <h1 className="text-xs font-bold tracking-[0.45em] mb-6 text-[#442D1C]/60">
                    THE SPACE
                </h1>
                <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                    Where earth meets <br/> intention.
                </h2>
            </div>
            <div className="md:w-1/2 flex items-end">
                <p className="text-lg leading-relaxed text-[#442D1C]/80 max-w-md">
                    Located in the quiet corners of the city, our studio is a refuge from the noise.
                    Designed with natural light, raw concrete, and open air to inspire focus and creativity.
                </p>
            </div>
        </div>

        {/* Hero Image - Wide */}
        <div className="w-full h-[60vh] mb-24 overflow-hidden rounded-sm animate-fade-up delay-200">
            <img 
                src={studioHero} 
                alt="Studio Interior" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000 ease-out" 
            />
        </div>

        {/* Info Grid: Facilities & Location */}
        <div className="grid md:grid-cols-2 gap-20">
            
            {/* Column 1: Equipment */}
            <div className="animate-fade-up delay-300">
                <h3 className="text-2xl font-serif mb-8 border-b border-[#442D1C]/20 pb-4">
                    Facilities
                </h3>
                <div className="grid grid-cols-1 gap-4">
                    {FACILITIES.map((item, i) => (
                        <div key={i} className="flex justify-between items-center py-2 border-b border-[#442D1C]/10 hover:pl-2 transition-all duration-300 cursor-default">
                            <span className="text-sm tracking-wide uppercase opacity-70">{item.name}</span>
                            <span className="font-serif text-lg">{item.count}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Column 2: Visit Info */}
            <div className="animate-fade-up delay-400">
                <h3 className="text-2xl font-serif mb-8 border-b border-[#442D1C]/20 pb-4">
                    Visit Us
                </h3>
                
                <div className="mb-10">
                    <p className="text-xs tracking-widest uppercase opacity-50 mb-3">Location</p>
                    <p className="text-xl font-serif">12, Art District Road, Surat</p>
                    <p className="text-[#442D1C]/70 mt-1">Gujarat, India</p>
                </div>

                <div className="mb-10">
                    <p className="text-xs tracking-widest uppercase opacity-50 mb-3">Open Hours</p>
                    <div className="flex justify-between max-w-xs mb-2 text-[#442D1C]/80 border-b border-[#442D1C]/5 pb-1">
                        <span>Mon - Fri</span>
                        <span>10am — 6pm</span>
                    </div>
                    <div className="flex justify-between max-w-xs text-[#442D1C]/80 border-b border-[#442D1C]/5 pb-1">
                        <span>Sat - Sun</span>
                        <span>11am — 4pm</span>
                    </div>
                </div>
                
                <button className="px-8 py-3 border border-[#442D1C] text-[#442D1C] text-xs uppercase tracking-widest hover:bg-[#442D1C] hover:text-[#EDD8B4] transition-all duration-500">
                    Get Directions
                </button>
            </div>
        </div>

        {/* Bottom Detail Image */}
        <div className="mt-24 w-full h-[40vh] overflow-hidden rounded-sm animate-fade-up delay-500">
             <img 
                src={studioDetail} 
                alt="Studio Texture" 
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-1000" 
            />
        </div>
    </div>
  );
}