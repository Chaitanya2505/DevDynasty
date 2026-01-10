import React, { useState } from 'react';
// Using placeholders - ensure you have real images in these paths or update them
import showcase1 from "../../assets/images/products/bowl.png"; 
import showcase2 from "../../assets/images/products/cup.png"; 
import showcase3 from "../../assets/images/products/plate.png"; 

export default function CustomOrders() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: '',
    budget: '',
    description: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Integration with backend would go here
    console.log("Form Submitted", formData);
    alert("Thank you. We will review your request and reply within 48 hours.");
  };

  return (
    <div className="min-h-screen bg-[#EDD8B4] pt-32 pb-20 px-6 md:px-20 text-[#442D1C]">
      
      {/* --- HEADER --- */}
      <div className="max-w-4xl mx-auto text-center mb-20 animate-fade-up">
        <h1 className="text-xs font-bold tracking-[0.45em] text-[#442D1C]/60 mb-6">
          BESPOKE COMMISSIONS
        </h1>
        <h2 className="text-4xl md:text-5xl font-serif mb-8">
          You dream it. We shape it.
        </h2>
        <p className="text-[#442D1C]/80 text-lg leading-relaxed max-w-2xl mx-auto">
          From full dinner sets to unique sculptural pieces. Collaborate with us to create 
          pottery that is exclusively yours. 
        </p>
      </div>

      {/* --- PAST COMMISSIONS SHOWCASE --- */}
      <div className="max-w-6xl mx-auto mb-32">
        <div className="flex items-center gap-4 mb-8 opacity-70">
          <span className="h-[1px] w-8 bg-[#442D1C]"></span>
          <span className="text-xs tracking-widest uppercase">Previous Commissions</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[showcase1, showcase2, showcase3].map((img, i) => (
                <div 
                    key={i} 
                    className="group relative overflow-hidden aspect-square bg-[#442D1C]/5 animate-fade-up"
                    style={{ animationDelay: `${i * 150}ms` }}
                >
                    <img 
                        src={img} 
                        alt="Custom Work" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-[#442D1C]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
            ))}
        </div>
      </div>

      {/* --- COMMISSION FORM --- */}
      <div className="max-w-3xl mx-auto bg-[#EDD8B4] border border-[#442D1C]/20 p-8 md:p-16 relative animate-fade-up delay-300">
        {/* Decorative corner lines */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#442D1C]"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#442D1C]"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#442D1C]"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#442D1C]"></div>

        <h3 className="text-2xl font-serif mb-10 text-center">Start Your Project</h3>

        <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Section 1: Contact */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="group">
                    <label className="block text-xs tracking-widest uppercase mb-3 text-[#442D1C]/60 group-focus-within:text-[#442D1C]">Name</label>
                    <input 
                        type="text" 
                        name="name"
                        required
                        className="w-full bg-transparent border-b border-[#442D1C]/30 py-2 text-[#442D1C] placeholder-[#442D1C]/30 focus:outline-none focus:border-[#442D1C] transition-colors"
                        placeholder="Jane Doe"
                        onChange={handleChange}
                    />
                </div>
                <div className="group">
                    <label className="block text-xs tracking-widest uppercase mb-3 text-[#442D1C]/60 group-focus-within:text-[#442D1C]">Email</label>
                    <input 
                        type="email" 
                        name="email"
                        required
                        className="w-full bg-transparent border-b border-[#442D1C]/30 py-2 text-[#442D1C] placeholder-[#442D1C]/30 focus:outline-none focus:border-[#442D1C] transition-colors"
                        placeholder="jane@example.com"
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Section 2: Details */}
            <div className="grid md:grid-cols-2 gap-8">
                <div className="group">
                    <label className="block text-xs tracking-widest uppercase mb-3 text-[#442D1C]/60">Object Type</label>
                    <select 
                        name="type" 
                        className="w-full bg-transparent border-b border-[#442D1C]/30 py-2 text-[#442D1C] focus:outline-none focus:border-[#442D1C] cursor-pointer"
                        onChange={handleChange}
                    >
                        <option value="" disabled selected>Select an option</option>
                        <option value="dinner-set">Full Dinner Set</option>
                        <option value="mugs">Set of Mugs/Cups</option>
                        <option value="vase">Vase / Planter</option>
                        <option value="sculpture">Art / Sculpture</option>
                        <option value="corporate">Corporate Gifting</option>
                    </select>
                </div>
                <div className="group">
                    <label className="block text-xs tracking-widest uppercase mb-3 text-[#442D1C]/60">Budget Estimate</label>
                    <select 
                        name="budget"
                        className="w-full bg-transparent border-b border-[#442D1C]/30 py-2 text-[#442D1C] focus:outline-none focus:border-[#442D1C] cursor-pointer"
                        onChange={handleChange}
                    >
                        <option value="" disabled selected>Select range</option>
                        <option value="under-5k">₹2,000 - ₹5,000</option>
                        <option value="5k-10k">₹5,000 - ₹10,000</option>
                        <option value="10k-20k">₹10,000 - ₹20,000</option>
                        <option value="20k+">₹20,000+</option>
                    </select>
                </div>
            </div>

            {/* Section 3: Vision */}
            <div className="group">
                <label className="block text-xs tracking-widest uppercase mb-3 text-[#442D1C]/60 group-focus-within:text-[#442D1C]">The Vision</label>
                <textarea 
                    name="description"
                    rows="4"
                    className="w-full bg-[#442D1C]/5 border border-transparent p-4 text-[#442D1C] placeholder-[#442D1C]/40 focus:outline-none focus:bg-white focus:border-[#442D1C]/20 transition-all resize-none"
                    placeholder="Describe the texture, color palette, or feeling you want the piece to evoke..."
                    onChange={handleChange}
                ></textarea>
            </div>

            {/* Section 4: File Upload */}
            <div className="group">
                <label className="block text-xs tracking-widest uppercase mb-3 text-[#442D1C]/60">Reference Images</label>
                <div className="border-2 border-dashed border-[#442D1C]/30 p-8 text-center hover:bg-[#442D1C]/5 transition-colors cursor-pointer relative">
                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" multiple />
                    <p className="text-sm font-serif mb-1">Click to upload sketches or mood boards</p>
                    <p className="text-xs opacity-50">JPG, PNG, PDF (Max 5MB)</p>
                </div>
            </div>

            {/* Submit */}
            <button className="w-full py-4 bg-[#442D1C] text-[#EDD8B4] text-xs uppercase tracking-[0.2em] hover:bg-[#2c1d12] transition-colors duration-500">
                Submit Inquiry
            </button>
            
            <p className="text-center text-xs text-[#442D1C]/50 mt-4">
                * Please note: Custom orders typically require 4-6 weeks for production.
            </p>

        </form>
      </div>
    </div>
  );
}