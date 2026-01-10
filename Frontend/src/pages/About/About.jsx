import React from 'react';
import heroImage from "../../assets/images/home/hero.png"; // Reuse or change image

export default function About() {
  return (
    <div className="bg-[#442D1C] min-h-screen text-[#EDD8B4]">
      
      {/* Section 1: Introduction */}
      <section className="pt-40 px-6 md:px-20 pb-20 max-w-7xl mx-auto">
        <h1 className="text-xs tracking-[0.45em] text-[#EDD8B4]/60 mb-10 animate-fade-up">
          ABOUT BASHO
        </h1>
        <div className="grid md:grid-cols-2 gap-20">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight animate-fade-up delay-100">
            Beauty found in the <br /> 
            <span className="italic opacity-70">imperfect</span> and <br />
            incomplete.
          </h2>
          <div className="pt-4 animate-fade-up delay-200">
            <p className="text-lg leading-relaxed text-[#EDD8B4]/80 mb-8">
              Basho was born from a desire to slow down. In a world of mass production, 
              we return to the clay, the wheel, and the fire.
            </p>
            <p className="text-lg leading-relaxed text-[#EDD8B4]/80">
              Every piece is hand-thrown in our Surat studio, embracing the philosophy of Wabi-Sabi—accepting the natural cycle of growth and decay.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Full Width Image */}
      <div className="w-full h-[60vh] overflow-hidden">
        <img 
          src={heroImage} 
          alt="Studio Texture" 
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* Section 3: The Process */}
      <section className="py-32 px-6 md:px-20 bg-[#EDD8B4] text-[#442D1C]">
        <div className="max-w-7xl mx-auto">
           <div className="flex flex-col md:flex-row justify-between mb-20">
             <h3 className="text-3xl font-serif">The Process</h3>
             <p className="md:w-1/3 text-[#442D1C]/70 mt-4 md:mt-0">
               Pottery is a lesson in patience. It takes 4-6 weeks to complete a single vessel.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {[
               { step: "01", title: "Throwing", desc: "Shaping raw earth on the wheel." },
               { step: "02", title: "Trimming", desc: "Refining the form as the clay stiffens." },
               { step: "03", title: "Firing", desc: "Transforming fragile dust into stone." }
             ].map((item) => (
               <div key={item.step} className="border-t border-[#442D1C]/20 pt-6 group hover:border-[#442D1C] transition-colors duration-500">
                 <span className="text-xs font-bold tracking-widest block mb-4">{item.step}</span>
                 <h4 className="text-xl font-serif mb-2">{item.title}</h4>
                 <p className="text-[#442D1C]/70">{item.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}