import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Testimonial } from '../types';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquareCode } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [autopilot, setAutopilot] = React.useState(true);

  const reviews: Testimonial[] = [
    {
      id: 't1',
      name: 'Prisha Sharma',
      role: 'Fine-Dining Columnist',
      text: 'An absolute masterpiece of outdoor architecture. The golden lights mapping against the star-filled Lalitpur skyline create an unparalleled, breath-taking atmosphere. The Galouti Kebabs melt on the tongue like silk.',
      rating: 5,
      date: 'May 2026'
    },
    {
      id: 't2',
      name: 'Rajesh Tripathi',
      role: 'Family Leisure Traveler (Jhansi)',
      text: 'LAVO is exactly what Southern UP was missing. Phenomenon-class layout and design details. The live music wasn’t loud or distracting, but rather cast a premium evening spell. Extremely safe and respectful for families too.',
      rating: 5,
      date: 'April 2026'
    },
    {
      id: 't3',
      name: 'Meera Upadhyay',
      role: 'Luxury Lifestyle Influencer',
      text: 'Breathtaking! Every square inch is deeply Instagram-worthy. We booked a Private Cabana for a family milestone; the custom flower and fireworks coordination was flawless. The Shahi Tukda with gold leaf is stellar!',
      rating: 5,
      date: 'May 2026'
    },
    {
      id: 't4',
      name: 'Vikram Rathore',
      role: 'Gourmet Enthusiast (New Delhi)',
      text: 'Top tier mixology. The Royal Golden Elixir mocktail is spectacular, infused with authentic cardamom. Pair it with the Dum Biryani and you are on a royal culinary expedition. The hospitality has a warm, noble soul.',
      rating: 5,
      date: 'March 2026'
    }
  ];

  React.useEffect(() => {
    if (!autopilot) return;
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [autopilot]);

  const handlePrev = () => {
    setAutopilot(false);
    setActiveIndex(prev => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setAutopilot(false);
    setActiveIndex(prev => (prev + 1) % reviews.length);
  };

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-neutral-950 border-t border-zinc-900 overflow-hidden">
      {/* Background visual cues */}
      <div className="absolute top-1/4 right-[5%] w-[350px] h-[350px] bg-gold-400/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header styling */}
        <div className="text-center max-w-2xl mx-auto mb-16 select-none">
          <div className="inline-flex items-center gap-2 text-accent-gold mb-4">
            <MessageSquareCode className="w-4 h-4" />
            <span className="font-mono text-[10px] uppercase tracking-[4px] font-semibold">Guest Chronicle</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Stories From Our Tables
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
            Discover what culinary critiques, elite travelers, and celebrating couples love most about the LAVO hospitality experience.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="relative min-h-[380px] md:min-h-[320px] max-w-4xl mx-auto flex items-center justify-center">
          
          {/* Decorative Big Quote Icon */}
          <div className="absolute top-[5%] left-[5%] text-zinc-900 pointer-events-none select-none opacity-40">
            <Quote className="w-24 h-24 stroke-1 fill-zinc-900/10" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="bg-glass-heavy border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-glow-gold relative z-10 text-center flex flex-col items-center justify-center w-full"
            >
              {/* Star rating */}
              <div className="flex text-accent-gold gap-1 justify-center mb-6">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent-gold text-accent-gold" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-serif italic text-lg md:text-xl text-zinc-200 tracking-wide leading-relaxed max-w-2xl mb-8">
                “{reviews[activeIndex].text}”
              </blockquote>

              {/* Reviewer Details */}
              <div className="flex flex-col items-center">
                {/* Circular Initial Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gold-600 to-accent-gold text-neutral-950 font-bold font-serif text-lg flex items-center justify-center mb-3 shadow-md">
                  {reviews[activeIndex].name.split(' ').map(n => n[0]).join('')}
                </div>
                <cite className="font-serif font-bold text-base text-zinc-100 not-italic">
                  {reviews[activeIndex].name}
                </cite>
                <span className="font-mono text-[10px] uppercase text-gold-300 tracking-[2px] mt-1">
                  {reviews[activeIndex].role} • {reviews[activeIndex].date}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Quick Slider Action buttons */}
          <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-20">
            <button
              onClick={handlePrev}
              className="bg-neutral-900/80 hover:bg-neutral-900 border border-zinc-800 text-accent-gold hover:text-white p-3 rounded-full cursor-pointer transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 z-20">
            <button
              onClick={handleNext}
              className="bg-neutral-900/80 hover:bg-neutral-900 border border-zinc-800 text-accent-gold hover:text-white p-3 rounded-full cursor-pointer transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dynamic dots indicator */}
        <div className="flex items-center justify-center gap-2.5 mt-8 select-none">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setAutopilot(false);
                setActiveIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === i ? 'w-8 bg-accent-gold shadow-[0_0_8px_rgba(226,183,110,0.8)]' : 'w-2.5 bg-zinc-800 hover:bg-zinc-700'
              }`}
              aria-label={`Slide ${i + 1}`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  );
}
