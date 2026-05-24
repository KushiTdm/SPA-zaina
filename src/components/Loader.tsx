import { useEffect, useState } from 'react';

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-deep-950 flex items-center justify-center transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="text-center animate-fade-in">
        <div className="relative flex items-center justify-center mb-8 w-24 h-24 mx-auto">
          <div className="absolute w-24 h-24 border border-gold-500/20 rounded-full animate-ping" />
          <div className="absolute w-16 h-16 border border-gold-500/40 rounded-full animate-pulse" />
          <span className="text-gold-400 text-3xl relative z-10">✦</span>
        </div>
        <p className="text-xs tracking-[0.5em] text-gold-600 uppercase mb-3 font-light">
          Institut de beauté
        </p>
        <h1 className="playfair text-5xl font-light text-cream tracking-[0.2em]">
          Zaïna
        </h1>
        <div className="mt-3 mx-auto h-px w-12 bg-gold-500/40" />
        <p className="mt-4 text-xs text-deep-300 font-light tracking-[0.3em]">
          L'orient au cœur de votre bien-être…
        </p>
      </div>
    </div>
  );
}
