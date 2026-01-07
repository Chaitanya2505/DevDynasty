import heroImage from "../../assets/images/home/hero.png";
import ClayWheel from "../../components/common/Claywheel";
import useParallax from "../../hooks/useParallax";

import cupImg from "../../assets/images/products/cup.png";
import bowlImg from "../../assets/images/products/bowl.png";
import plateImg from "../../assets/images/products/plate.png";
import workshopImg from "../../assets/images/workshops/teaser.png";

import ScrollIndicator from "../../components/common/ScrollIndicator";

export default function Home() {
  const offset = useParallax(0.15);

  const products = [
    { image: cupImg, title: "Tea Cup", kanji: "茶" },
    { image: bowlImg, title: "Clay Bowl", kanji: "器" },
    { image: plateImg, title: "Stone Plate", kanji: "皿" },
  ];

  return (
    <main className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">

      {/* HERO */}
      <section id="hero" className="relative h-screen snap-start flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            transform: `translateY(${offset}px)`,
          }}
        />
        <div className="absolute inset-0 bg-[#442D1C]/30" />
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[url('/textures/washi.png')]" />

        <ClayWheel />

        <div className="relative z-10 ml-6 md:ml-24 mb-28">
          <button className="px-10 py-4 border border-[#EDD8B4] text-[#EDD8B4]
            text-xs uppercase tracking-[0.35em]
            hover:bg-[#EDD8B4] hover:text-[#442D1C]
            transition-all duration-500">
            Explore Collection
          </button>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="snap-start min-h-screen bg-[#EDD8B4] px-8 md:px-16 py-32 relative">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('/textures/washi.png')]" />

        <div className="relative max-w-7xl mx-auto">
          <h2 className="font-serif text-base tracking-[0.45em] text-[#442D1C] mb-24">
            器 — VESSELS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-28">
            {products.map((p, i) => (
              <div key={i} className="group">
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

      {/* STORY */}
      <section id="story" className="snap-start min-h-screen bg-[#442D1C] flex items-center px-8 md:px-16 relative">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[url('/textures/washi.png')]" />
        <div className="relative max-w-5xl mx-auto">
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

      {/* WORKSHOPS */}
      <section id="workshops" className="snap-start min-h-screen bg-[#EDD8B4] flex items-center px-8 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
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
          </div>
        </div>
      </section>

      {/* SINGLE GLOBAL SCROLL INDICATOR */}
      <ScrollIndicator />

    </main>
  );
}
