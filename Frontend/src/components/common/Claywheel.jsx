export default function ClayWheel() {
  return (
    <div className="absolute bottom-10 right-10 opacity-70">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full
          border border-[#8E5022]/40 animate-spin-slow" />
        <div className="absolute inset-3 rounded-full
          border border-[#C85428]/30 animate-pulse" />
      </div>
    </div>
  );
}
