import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon, MapPin } from 'lucide-react';

interface GalleryProps {
  images: {
    rooftopHero: string;
    diningTable: string;
    gourmetDish: string;
    loungeCorner: string;
  };
}

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'Rooftop' | 'Food & Drink' | 'Seating' | 'Decor';
  description: string;
}

export default function Gallery({ images }: GalleryProps) {
  const [activeFilter, setActiveFilter] = React.useState<'All' | 'Rooftop' | 'Food & Drink' | 'Seating' | 'Decor'>('All');
  const [selectedImageIndex, setSelectedImageIndex] = React.useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      src: images.rooftopHero,
      title: 'Celestial Rooftop Horizon',
      category: 'Rooftop',
      description: 'Panoramic night sky vistas framed with gold lighting grids and botanical ceilings.'
    },
    {
      id: 'g2',
      src: images.diningTable,
      title: 'Intimate Candlelit Table',
      category: 'Seating',
      description: 'Our romantic setup with flickering candles, premium glassware, and custom flower centerpieces.'
    },
    {
      id: 'g3',
      src: images.gourmetDish,
      title: 'LAVO Signature Plating',
      category: 'Food & Drink',
      description: 'Indian fusion gastronomy with a custom crafted garnished mint mocktail on slate texture.'
    },
    {
      id: 'g4',
      src: images.loungeCorner,
      title: 'The Greenery Lounge Corner',
      category: 'Seating',
      description: 'Plush velvet seating beneath warm hanging tungsten bulbs and vertical gardens.'
    },
    {
      id: 'g5',
      src: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800',
      title: 'Artisanal Golden Mocktail',
      category: 'Food & Drink',
      description: 'Infused botanicals and cold brew spices prepared by our head mixologist.'
    },
    {
      id: 'g6',
      src: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800',
      title: 'Grand Family Seating',
      category: 'Decor',
      description: 'Warm glowing overhead chandeliers illuminating custom-fitted family tables.'
    },
    {
      id: 'g7',
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
      title: 'Chilled Champagne Bar',
      category: 'Food & Drink',
      description: 'Vibrant celebratory setups for milestones, showers, and elite evening gatherings.'
    },
    {
      id: 'g8',
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
      title: 'LAVO Ambient Pillars',
      category: 'Decor',
      description: 'Exquisite custom brass mesh structures reflecting the golden hues of modern lanterns.'
    }
  ];

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const filterTabs: Array<'All' | 'Rooftop' | 'Food & Drink' | 'Seating' | 'Decor'> = [
    'All',
    'Rooftop',
    'Food & Drink',
    'Seating',
    'Decor'
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      const prevIndex = (selectedImageIndex - 1 + filteredItems.length) % filteredItems.length;
      setSelectedImageIndex(prevIndex);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      const nextIndex = (selectedImageIndex + 1) % filteredItems.length;
      setSelectedImageIndex(nextIndex);
    }
  };

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-neutral-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-accent-gold mb-4">
              <ImageIcon className="w-4 h-4" />
              <span className="font-mono text-[10px] uppercase tracking-[4px] font-semibold">Visual Aesthetics</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              A Glimpse of Rooftop Grandeur
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 bg-neutral-900/60 p-1.5 rounded-xl border border-zinc-800 self-start md:self-auto">
            {filterTabs.map(tab => (
              <button
                key={tab}
                onClick={() => {
                  setActiveFilter(tab);
                  setSelectedImageIndex(null); // Reset lightbox on filter change
                }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeFilter === tab
                    ? 'bg-gradient-to-tr from-gold-600 to-accent-gold text-neutral-950 font-bold shadow-lg'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-neutral-800/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          id="gallery-masonry"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                id={`gallery-item-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                onClick={() => setSelectedImageIndex(index)}
                className="group relative h-80 rounded-2xl overflow-hidden border border-zinc-800 cursor-pointer shadow-lg"
              >
                {/* Image */}
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
                />

                {/* Glassy overlay hovering container */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

                {/* Title & Info on Hover */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#e2b76e] mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-accent-gold group-hover:text-glow-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-xs font-light tracking-wide mt-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                    {item.description}
                  </p>
                  
                  {/* Glowing Eye Indicator */}
                  <div className="absolute top-4 right-4 bg-glass border border-gold-300/15 p-2 rounded-full text-accent-gold transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal Carousel */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 select-none"
              onClick={() => setSelectedImageIndex(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-white bg-neutral-900/80 p-3 rounded-full border border-zinc-800 transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev Carousel Nav */}
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 text-accent-gold hover:text-white bg-neutral-905/70 p-4 rounded-full border border-gold-400/10 hover:border-gold-300/30 transition-all cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Carousel Content */}
              <motion.div
                key={selectedImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl max-h-[75vh] md:max-h-[80vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[selectedImageIndex].src}
                  alt={filteredItems[selectedImageIndex].title}
                  referrerPolicy="no-referrer"
                  className="rounded-xl border border-zinc-900 object-contain max-w-full max-h-[60vh] md:max-h-[70vh] shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
                />

                {/* Subtitle Information Box */}
                <div className="mt-4 text-center max-w-2xl px-4">
                  <span className="font-mono text-[9px] uppercase tracking-[4px] text-accent-gold mb-1 inline-block">
                    {filteredItems[selectedImageIndex].category} • LAVO
                  </span>
                  <h4 className="font-serif text-xl font-bold text-white mb-1.5">
                    {filteredItems[selectedImageIndex].title}
                  </h4>
                  <p className="text-zinc-400 text-xs md:text-sm font-light">
                    {filteredItems[selectedImageIndex].description}
                  </p>
                </div>
              </motion.div>

              {/* Next Carousel Nav */}
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 text-accent-gold hover:text-white bg-neutral-905/70 p-4 rounded-full border border-gold-400/10 hover:border-gold-300/30 transition-all cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Fractional Status */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 text-xs font-mono">
                {selectedImageIndex + 1} / {filteredItems.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
