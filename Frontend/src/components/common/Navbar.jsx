import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  { name: "Home", to: "/" },
  { name: "Shop", to: "/products" },
  { name: "Workshops", to: "/workshops" },
  { name: "Studio", to: "/studio" },
  { name: "About", to: "/about" },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [darkText, setDarkText] = useState(false);

  // HOME → scroll-based color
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

  // OTHER PAGES → fixed color
  useEffect(() => {
    if (isHome) return;

    const lightPages = ["/products", "/studio"];
    const darkPages = ["/about", "/workshops"];

    if (lightPages.includes(location.pathname)) {
      setDarkText(true);
    } else if (darkPages.includes(location.pathname)) {
      setDarkText(false);
    }
  }, [location.pathname, isHome]);

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        px-6 md:px-12 py-5
        flex justify-between items-center
        transition-colors duration-100
        ${darkText ? "text-[#442D1C]" : "text-[#EDD8B4]"}
      `}
    >
      {/* LOGO */}
      <NavLink
        to="/"
        className="font-serif tracking-widest text-xl"
      >
        Basho
      </NavLink>

      {/* LINKS */}
      <div className="hidden md:flex gap-10 text-[12.5px] uppercase tracking-[0.35em]">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `relative transition-opacity duration-100
               ${isActive ? "opacity-100 font-semibold" : "opacity-70 hover:opacity-100"}`
            }
          >
            {({ isActive }) => (
              <>
                {link.name}
                <span
                  className={`
                    absolute -bottom-[6px] left-0 h-[1px] bg-current
                    transition-all duration-150
                    ${isActive ? "w-full" : "w-0"}
                  `}
                />
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
