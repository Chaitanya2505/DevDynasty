import { useEffect, useState } from "react";

export default function ScrollIndicator() {
  const [dark, setDark] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const sections = [
      { id: "hero", dark: false },
      { id: "products", dark: true },
      { id: "story", dark: false },
      { id: "workshops", dark: true, hide: true }, // 👈 hide at end
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find(s => s.id === entry.target.id);
            if (!match) return;

            setDark(match.dark);
            setVisible(!match.hide);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`
        fixed bottom-10 left-1/2 -translate-x-1/2 z-40
        flex flex-col items-center pointer-events-none
        transition-all duration-150
        ${dark ? "text-[#442D1C]" : "text-[#EDD8B4]"}
      `}
    >
      {/* Smaller text */}
      <span className="mb-2 text-[9px] tracking-[0.4em] opacity-90">
        SCROLL
      </span>

      {/* Shorter line */}
      <div
        className={`
          relative h-14 w-[1.5px] overflow-hidden rounded-full
          ${dark ? "bg-[#442D1C]/25" : "bg-[#EDD8B4]/25"}
        `}
      >
        <div
          className={`
            absolute top-0 left-0 w-full h-5 animate-scrollFlow
            ${dark ? "bg-[#442D1C]" : "bg-[#EDD8B4]"}
          `}
        />
      </div>
    </div>
  );
}
