import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Feather, Compass, MapPinIcon } from 'lucide-react';

// @ts-ignore
import skyDineLogo from '../assets/images/lavo_sky_dine_logo_1779259074005.png';

interface AboutProps {
  aboutImage: string;
}

export default function About({ aboutImage }: AboutProps) {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-neutral-950 overflow-hidden">
      {/* Decorative radial glows */}
      <div className="absolute top-1/3 left-[-10%] w-[500px] h-[500px] bg-gold-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Elegant Images Collage with Decorative Lines */}
        <motion.div
          id="about-visuals"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          {/* Premium Logo Seal Overlay */}
          <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 z-10 w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full border border-gold-300/20 p-1 bg-neutral-950 shadow-2xl overflow-hidden hover:rotate-6 transition-all duration-500">
            <img 
              src={skyDineLogo} 
              alt="LAVO SKY DINE logo seal" 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Main Luxury Image Wrapper */}
          <div className="relative group overflow-hidden rounded-2xl border border-gold-300/10 shadow-3xl shadow-black/80">
            {/* Gold highlight accent frame */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-gold-500/15 via-transparent to-accent-gold/10 rounded-2xl opacity-100 blur-[2px] transition-all duration-500 group-hover:opacity-100"></div>

            <img
              src={aboutImage}
              alt="Romantic rooftop table setup with flickering candles at LAVO"
              referrerPolicy="no-referrer"
              className="relative rounded-2xl w-full h-[350px] md:h-[500px] object-cover transform scale-100 hover:scale-105 transition-transform duration-700"
            />
            {/* Vignette effect inside the card */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 to-transparent"></div>
          </div>

          {/* Floating Aesthetic Overlay Card */}
          <div className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-6 bg-glass-heavy border border-gold-300/10 p-5 rounded-2xl shadow-2xl max-w-[240px] hidden sm:block">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-accent-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-accent-gold text-accent-gold" />
                ))}
              </div>
            </div>
            <p className="font-serif italic text-zinc-100 text-sm mb-1">
              "The finest atmosphere in all of Uttar Pradesh. Truly instagrammable."
            </p>
            <span className="font-mono text-[10px] uppercase text-gold-300 tracking-wider">
              — Luxury Dining India
            </span>
          </div>

          {/* Luxury background framing lines */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-accent-gold/30 rounded-tl-lg pointer-events-none"></div>
          <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-accent-gold/30 rounded-bl-lg pointer-events-none"></div>
        </motion.div>

        {/* Right Side: Copywriting */}
        <motion.div
          id="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          {/* Mini Header Accent */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[1px] bg-accent-gold"></span>
            <span className="font-mono text-xs uppercase tracking-[4px] text-accent-gold font-medium">
              Celestial Ambience
            </span>
          </div>

          {/* Big Section Head */}
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Where Historic Charm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-accent-gold">
              Meets Celestial Heights
            </span>
          </h2>

          {/* Descriptive text */}
          <div className="space-y-6 text-zinc-400 font-light leading-relaxed text-sm md:text-base">
            <p>
              Located in the heart of Lalitpur, Uttar Pradesh, <strong className="text-zinc-200">LAVO</strong> rises as a sanctuary of premium fine dining. Our architectural philosophy blends magnificent royal aesthetic elements of North India with high-end, clean-lined, modern terrace styling. 
            </p>
            <p>
              Immerse yourself under a blanket of stars. Bask in our glowing, meticulously designed warm ambient lighting, which casts a romantic spell of gold across the dining decks. Our iconic botanical walls, waterfall glass panels, and aesthetic private cabanas provide a breathtaking, deeply immersive environment.
            </p>
            <p>
              Whether celebrating private life milestones, dining with loved ones, or enjoying high-energy live acoustic music nights with companions, LAVO is designed to elevate every single sense.
            </p>
          </div>

          {/* Core USP Badges */}
          <div className="grid grid-cols-2 gap-6 pt-10 border-t border-zinc-800 mt-8">
            <div className="flex items-start gap-4">
              <div className="bg-gold-500/10 p-3 rounded-xl border border-gold-300/10 text-accent-gold shrink-0">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-zinc-100 font-bold text-sm">Stellar Vistas</h4>
                <p className="text-zinc-500 text-xs mt-0.5">360° breathtaking city horizons</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gold-500/10 p-3 rounded-xl border border-gold-300/10 text-accent-gold shrink-0">
                <Feather className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-zinc-100 font-bold text-sm">Opulent Comfort</h4>
                <p className="text-zinc-500 text-xs mt-0.5">Plush velvet, intimate seating</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
