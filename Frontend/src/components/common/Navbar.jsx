import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/shop" }, // Updated from /products
  { name: "Workshops", to: "/workshops" },
  { name: "Studio", to: "/studio" },
  { name: "Custom", to: "/custom-orders" }, // Added Custom Orders
  { name: "About", to: "/about" },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [darkText, setDarkText] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile Menu State

  // --- 1. HOME PAGE SCROLL LOGIC ---
  useEffect(() => {
    if (!isHome) return;

    const sections = [
      { id: "hero", dark: false },
      { id: "products", dark: true },
      { id: "story", dark: false },
      { id: "workshops", dark: true },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) setDarkText(match.dark);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  // --- 2. OTHER PAGES STATIC COLOR LOGIC ---
  useEffect(() => {
    // Close mobile menu when route changes
    setIsMenuOpen(false);

    if (isHome) return;

    // Define which pages need Dark Text (Light Backgrounds)
    const lightPages = ["/shop", "/studio", "/custom-orders"];
    // Define which pages need Light Text (Dark Backgrounds)
    const darkPages = ["/about", "/workshops"];

    if (lightPages.includes(location.pathname)) {
      setDarkText(true);
    } else if (darkPages.includes(location.pathname)) {
      setDarkText(false);
    }
  }, [location.pathname, isHome]);

  // Toggle Body Scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  // Dynamic Text Color Class
  const textColorClass = isMenuOpen 
    ? "text-[#EDD8B4]" // Always light when menu is open (dark overlay)
    : darkText ? "text-[#442D1C]" : "text-[#EDD8B4]";

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 w-full z-50
          px-6 md:px-12 py-6
          flex justify-between items-center
          transition-colors duration-300
          ${textColorClass}
        `}
      >
        {/* LOGO */}
        <NavLink to="/" className="font-serif tracking-[0.2em] text-xl font-bold uppercase z-50">
          Basho
        </NavLink>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.3em] font-medium">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative transition-opacity duration-300 hover:opacity-100
                 ${isActive ? "opacity-100" : "opacity-60"}`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  <span
                    className={`
                      absolute -bottom-2 left-0 h-[1px] bg-current
                      transition-all duration-300 ease-out
                      ${isActive ? "w-full" : "w-0"}
                    `}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* MOBILE BURGER BUTTON */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="md:hidden z-50 focus:outline-none p-2"
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all duration-300 bg-current ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 mb-1.5 transition-all duration-300 bg-current ${isMenuOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 transition-all duration-300 bg-current ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <div className={`
        fixed inset-0 bg-[#442D1C] z-40 flex flex-col items-center justify-center gap-8
        transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}>
         {links.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={`text-3xl font-serif text-[#EDD8B4] tracking-widest transition-transform duration-500 delay-[${i * 50}ms]
                ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
              `}
            >
              {link.name}
            </NavLink>
         ))}
      </div>
    </>
  );
}