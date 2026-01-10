import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollIndicator() {
  const [dark, setDark] = useState(false);
  const [visible, setVisible] = useState(true);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    // Hide immediately if not on home page
    if (!isHome) {
      setVisible(false);
      return;
    }

    const sections = [
      { id: "hero", dark: false },
      { id: "products", dark: true },
      { id: "story", dark: false },
      { id: "workshops", dark: true, hide: true }, // Hide at the bottom
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find(s => s.id === entry.target.id);
            if (!match) return;

            setDark(match.dark);
            // If the section says hide, hide it. Otherwise show it.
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
  }, [isHome, location]); // Re-run if location changes

  // Fade out transition
  return (
    <div
      className={`
        fixed bottom-10 left-1/2 -translate-x-1/2 z-40
        flex flex-col items-center pointer-events-none
        transition-opacity duration-500 ease-out
        ${visible ? "opacity-100" : "opacity-0"}
        ${dark ? "text-[#442D1C]" : "text-[#EDD8B4]"}
      `}
    >
      <span className="mb-3 text-[9px] tracking-[0.4em] opacity-80 font-sans">
        SCROLL
      </span>

      <div
        className={`
          relative h-16 w-[1px] overflow-hidden
          ${dark ? "bg-[#442D1C]/20" : "bg-[#EDD8B4]/20"}
        `}
      >
        <div
          className={`
            absolute top-0 left-0 w-full h-1/2 animate-[scrollFlow_2s_ease-in-out_infinite]
            ${dark ? "bg-[#442D1C]" : "bg-[#EDD8B4]"}
          `}
        />
      </div>
    </div>
  );
}