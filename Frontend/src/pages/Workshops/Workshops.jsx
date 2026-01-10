import React from 'react';
// Make sure this path matches your actual folder structure!
import workshopImg from "../../assets/images/workshops/teaser.png"; 

export default function Workshops() {
  // Correct variable definition
  const COURSES = [
    { title: "Intro to Wheel", duration: "2 Hours", price: "₹2,500", level: "Beginner" },
    { title: "Hand-building Basics", duration: "3 Hours", price: "₹3,000", level: "All Levels" },
    { title: "Mastering Glazes", duration: "2 Days", price: "₹8,000", level: "Intermediate" },
  ];

  return (
    <div className="min-h-screen bg-[#442D1C] text-[#EDD8B4] pt-32 pb-20 px-6 md:px-20">
      
      {/* Intro */}
      <div className="max-w-4xl mx-auto text-center mb-24 animate-fade-up">
        <h1 className="text-xs tracking-[0.45em] text-[#EDD8B4]/60 mb-6">WORKSHOPS</h1>
        <h2 className="text-4xl md:text-5xl font-serif mb-8">Get your hands dirty.</h2>
        <p className="text-[#EDD8B4]/70 text-lg max-w-2xl mx-auto">
          Join us in the studio to learn the ancient art of ceramics. 
          Classes are small, intimate, and focused on technique.
        </p>
      </div>

      {/* Featured Image */}
      <div className="max-w-6xl mx-auto mb-24 animate-fade-up delay-200">
        <img 
          src={workshopImg} 
          alt="Workshop Class" 
          className="w-full h-[400px] object-cover rounded-sm opacity-90" 
        />
      </div>

      {/* Course List */}
      <div className="max-w-5xl mx-auto">
        {/* FIX: Changed COURSSES to COURSES */}
        {COURSES.map((course, i) => (
          <div 
            key={i} 
            className="group flex flex-col md:flex-row justify-between items-center py-10 border-b border-[#EDD8B4]/20 hover:border-[#EDD8B4] transition-colors duration-300 animate-fade-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <h3 className="text-2xl font-serif mb-2">{course.title}</h3>
              <div className="flex gap-4 text-xs tracking-widest text-[#EDD8B4]/60 justify-center md:justify-start">
                <span>{course.duration}</span>
                <span>•</span>
                <span>{course.level}</span>
              </div>
            </div>

            <div className="flex items-center gap-8">
              <span className="text-xl font-light">{course.price}</span>
              <button className="px-8 py-3 border border-[#EDD8B4] text-[#EDD8B4] text-xs uppercase tracking-widest hover:bg-[#EDD8B4] hover:text-[#442D1C] transition-all duration-300">
                Book Seat
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}