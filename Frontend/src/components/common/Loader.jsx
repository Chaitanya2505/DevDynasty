import { useEffect, useState } from "react";

const verses = [
  "Do not seek to follow in the footsteps of the wise. Seek what they sought.",
  "Every day is a journey, and the journey itself is home.",
  "The temple bell stops — but the sound keeps coming out of the flowers.",
  "Learn about a pine tree from a pine tree, and about a bamboo plant from a bamboo plant.",
  "Wherever you go, go with all your heart."
];

export default function Loader({ onFinish }) {
  const [verse] = useState(
    verses[Math.floor(Math.random() * verses.length)]
  );
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true); // start fade
      onFinish();       // app starts fading in underneath
    }, 2600);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className={`
        fixed inset-0 z-[9999]
        flex items-center justify-center
        transition-opacity duration-700
        ${fadeOut ? "opacity-0" : "opacity-100"}
      `}
      style={{
        background:
          "linear-gradient(135deg, #442D1C, #8E5022, #EDD8B4)",
      }}
    >
      <div className="text-center px-10 max-w-xl">
        <p className="text-[#EDD8B4] text-lg leading-relaxed opacity-0 animate-loaderFade">
          “{verse}”
        </p>

        <p className="mt-6 text-xs tracking-[0.35em] text-[#EDD8B4]/70 uppercase opacity-0 animate-loaderFade delay-500">
          Matsuo Bashō
        </p>
      </div>
    </div>
  );
}
