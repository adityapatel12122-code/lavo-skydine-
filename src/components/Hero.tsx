import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, ChevronDown, Sparkles } from 'lucide-react';

interface HeroProps {
  heroImage: string;
}

export default function Hero({ heroImage }: HeroProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  // Custom parallax scroll values using motion
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 500], [0, 150]);
  const yText = useTransform(scrollY, [0, 500], [0, -50]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);

  const scrollToSection = (id: string) => {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950"
    >
      {/* Parallax Background Container */}
      <motion.div
        id="hero-background-parallax"
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage: `url(${heroImage})`,
          y: yBg,
        }}
      >
        {/* Deep, premium multi-layered overlays to ground text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-neutral-950"></div>
        <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.85)_100%)"></div>
      </motion.div>

      {/* Floating particles background hint */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-accent-gold/20 rounded-full blur-[2px] animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-gold-400/30 rounded-full blur-[1px] animate-pulse [animation-delay:1.5s]"></div>
        <div className="absolute top-1/2 right-1/3 w-4 h-4 bg-accent-gold/10 rounded-full blur-[4px] animate-pulse [animation-delay:3s]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center select-none">
        <motion.div
          id="hero-body-content"
          style={{ y: yText, opacity: opacityText }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Tag badge */}
          <div className="inline-flex items-center gap-2 bg-gold-300/10 border border-gold-300/20 px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-accent-gold" />
            <span className="font-mono text-[10px] uppercase tracking-[4px] text-accent-gold font-semibold">
              The Epitome of Lalitpur Luxury
            </span>
          </div>

          {/* Large Heading */}
          <h1 className="font-serif text-7xl md:text-9xl lg:text-[11rem] font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-gold-100 via-gold-200 to-gold-400 drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] [text-shadow:_0_0_80px_rgba(226,183,110,0.15)] select-text mb-0.5 animate-pulse [animation-duration:6s]">
            LAVO
          </h1>
          
          {/* Sky Dine Secondary Branding Line with high tracking */}
          <span className="font-mono text-sm md:text-lg tracking-[8px] md:tracking-[12px] text-gold-300 uppercase select-none mb-8 block font-medium">
            S K Y   D I N E
          </span>

          {/* Subheading / Tagline */}
          <p className="font-serif italic text-2xl md:text-4xl lg:text-5xl text-zinc-100 font-light tracking-wide mb-10 [text-shadow:_0_2px_10px_rgba(0,0,0,0.6)]">
            “Elevate Your Dining Experience”
          </p>

          {/* Meta specs */}
          <p className="max-w-xl text-sm md:text-base text-zinc-400 font-sans tracking-wide leading-relaxed mb-12 font-light">
            Perched above the city with panoramic vistas. Marrying historic, opulent Uttar Pradesh architectural beauty with signature mocktails, live music, and unforgettable fine dining.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-5 md:gap-6 justify-center w-full max-w-md">
            <button
              id="hero-book-cta"
              onClick={() => scrollToSection('#reservation')}
              className="w-full sm:w-auto bg-gradient-to-r from-gold-600 to-accent-gold hover:from-accent-gold hover:to-gold-500 text-neutral-950 font-bold uppercase tracking-wider py-4 px-10 rounded-full shadow-[0_8px_24px_rgba(226,183,110,0.3)] hover:shadow-[0_12px_32px_rgba(226,183,110,0.5)] cursor-pointer hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2.5 text-sm"
            >
              <Calendar className="w-4 h-4 fill-neutral-950" />
              Book A Table
            </button>
            
            <button
              id="hero-menu-cta"
              onClick={() => scrollToSection('#menu')}
              className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-gold-300 hover:text-white border border-gold-300/30 hover:border-gold-300/60 font-bold uppercase tracking-wider py-4 px-10 rounded-full cursor-pointer hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center text-sm"
            >
              View Menu
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating indicator to proceed further */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6, y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity bg-neutral-950/40 p-2.5 rounded-full backdrop-blur-sm border border-white/5"
      >
        <span className="font-mono text-[9px] uppercase tracking-[3px] text-zinc-400">Discover More</span>
        <ChevronDown className="w-4 h-4 text-accent-gold" />
      </motion.div>

      {/* Subtle bottom visual glow separator */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-950 to-transparent"></div>
    </div>
  );
}
