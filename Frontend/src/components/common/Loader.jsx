import { useEffect, useState } from "react";

const verses = [
  "Do not seek to follow in the footsteps of the wise. Seek what they sought.",
  "Every day is a journey, and the journey itself is home.",
  "The temple bell stops — but the sound keeps coming out of the flowers.",
  "Learn about a pine tree from a pine tree, and about a bamboo plant from a bamboo plant.",
  "Wherever you go, go with all your heart."
];

export default function Loader({ onFinish }) {
  const [verse] = useState(verses[Math.floor(Math.random() * verses.length)]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // 1. Show text for 2.5s
    const timer = setTimeout(() => {
      setIsVisible(false); // Trigger fade out
      
      // 2. Actually unmount/hide after fade finishes (500ms transition)
      setTimeout(() => {
        onFinish();
      }, 700); 
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className={`
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-[#442D1C] 
        transition-all duration-[800ms] ease-in-out
        ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"}
      `}
    >
      <div className="text-center px-8 max-w-xl">
        <p className={`
           text-[#EDD8B4] text-lg md:text-xl font-serif italic leading-relaxed
           transition-all duration-1000 transform
           ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
        `}>
          “{verse}”
        </p>

        <div className={`
           mt-6 h-[1px] w-10 bg-[#EDD8B4]/30 mx-auto
           transition-all duration-1000 delay-300
           ${isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}
        `}/>

        <p className={`
           mt-4 text-[10px] tracking-[0.4em] text-[#EDD8B4]/60 uppercase
           transition-all duration-1000 delay-500
           ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
        `}>
          Matsuo Bashō
        </p>
      </div>
    </div>
  );
}