export default function ProductCard({ image, title, kanji }) {
  return (
    <div className="group relative overflow-hidden">
      {/* Product Image */}
      <img
        src={image}
        alt={title}
        className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Kanji Overlay */}
      <div className="absolute inset-0 flex items-center justify-center
        bg-[#442D1C]/40 opacity-0 group-hover:opacity-100
        transition-opacity duration-700">
        <span className="text-6xl text-[#EDD8B4] font-light
          tracking-widest blur-sm group-hover:blur-0
          transition-all duration-700">
          {kanji}
        </span>
      </div>

      {/* Product Title */}
      <div className="mt-4 text-sm tracking-wide text-[#442D1C]">
        {title}
      </div>
    </div>
  );
}
