export default function ClayWheel() {
  return (
    <div className="absolute bottom-12 right-12 opacity-40 pointer-events-none mix-blend-multiply">
      <div className="relative w-32 h-32 md:w-40 md:h-40">
        
        {/* Outer Ring: Changed 12s -> 30s (Very Slow) */}
        <div className="absolute inset-0 rounded-full
          border border-[#442D1C] border-dashed
          animate-[spin_30s_linear_infinite]" 
        />
        
        {/* Inner Ring: Changed 8s -> 20s (Reverse Slow) */}
        <div className="absolute inset-4 rounded-full
          border border-[#8E5022] opacity-60
          animate-[spin_20s_linear_infinite_reverse]" 
        />
        
        <div className="absolute inset-0 m-auto w-3 h-3 rounded-full bg-[#442D1C] animate-pulse" />
      </div>
    </div>
  );
}