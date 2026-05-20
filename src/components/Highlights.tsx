import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Flame, Music, Crown, LucideIcon } from 'lucide-react';

interface Highlight {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  badge: string;
}

export default function Highlights() {
  const highlights: Highlight[] = [
    {
      id: 'rooftop-dining',
      title: 'Rooftop Dining',
      description: 'Dine above the skyline of Lalitpur. Perfect panoramic fresh-air seating with spectacular lookouts over Uttar Pradesh, blending nature with ultimate design.',
      icon: Utensils,
      badge: 'Al Fresco'
    },
    {
      id: 'luxury-ambience',
      title: 'Luxury Ambience',
      description: 'Carefully curated warm lighting, gold brass finishes, waterfall panels, and cozy velvet lounge corners designed for romantic couples and grand family dinners.',
      icon: Flame,
      badge: 'Breathtaking'
    },
    {
      id: 'live-music',
      title: 'Live Music Nights',
      description: 'Sip on signature mocktails while listening to live acoustic acts, fusion violinists, and mesmerizing musical setups that echo beautifully across our open-air lounge.',
      icon: Music,
      badge: 'Every Weekend'
    },
    {
      id: 'private-celebrations',
      title: 'Private Celebrations',
      description: 'From dream anniversary candlelit setups to luxurious birthday get-togethers, enjoy tailor-made catering, floral decorations, and VIP private cabanas.',
      icon: Crown,
      badge: 'Elite Venues'
    }
  ];

  return (
    <section id="highlights" className="relative py-24 md:py-32 bg-neutral-950 overflow-hidden border-t border-zinc-900">
      {/* Background Decorative Ambient Radial Glow */}
      <div className="absolute bottom-1/4 right-[-10%] w-[450px] h-[450px] bg-accent-gold/5 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-400/20 px-3 py-1 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></span>
            <span className="font-mono text-[10px] uppercase tracking-[3px] text-accent-gold font-semibold">
              The LAVO Standard
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Curated For Discriminating Taste
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light font-sans leading-relaxed">
            Every element, layout, and lighting angle is custom-crafted to ensure your visit transcends a mere meal and becomes a core aesthetic memory.
          </p>
        </div>

        {/* 4 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative h-full bg-glass-heavy border border-zinc-800 hover:border-accent-gold/40 rounded-2xl p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-[0_15px_40px_rgba(226,183,110,0.15)] overflow-hidden"
              >
                {/* Accent glow on top-right corners on card hover */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-accent-gold/5 blur-2xl group-hover:bg-accent-gold/20 transition-all duration-500 rounded-full"></div>

                <div>
                  {/* Badge & Icon Area */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a880] bg-gold-400/10 border border-gold-300/10 px-2.5 py-1 rounded-md">
                      {item.badge}
                    </span>
                    <div className="text-accent-gold group-hover:scale-110 transition-transform duration-300 bg-gold-500/5 p-2 rounded-lg border border-gold-300/5">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-zinc-100 group-hover:text-accent-gold group-hover:text-glow-gold transition-colors duration-300 mb-4">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Micro interactivity footer inside card */}
                <div className="pt-2 flex items-center gap-1 text-accent-gold opacity-45 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-xs font-mono font-medium tracking-wider">
                  <span>DISCOVER EXPERIENCE</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
