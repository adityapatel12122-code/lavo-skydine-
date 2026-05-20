import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { BookOpen, Search, Download, Star, CheckCircle, FileText, Printer } from 'lucide-react';
import { getMenuItems } from '../data';

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = React.useState<MenuItem['category']>('Starters');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [downloadStep, setDownloadStep] = React.useState<'idle' | 'compiling' | 'ready'>('idle');
  const [menuItems, setMenuItems] = React.useState<MenuItem[]>([]);

  // Load menu items on mount and on custom update event
  React.useEffect(() => {
    setMenuItems(getMenuItems());

    const handleMenuUpdate = () => {
      setMenuItems(getMenuItems());
    };

    window.addEventListener('lavo_menu_updated', handleMenuUpdate);
    window.addEventListener('storage', handleMenuUpdate);
    return () => {
      window.removeEventListener('lavo_menu_updated', handleMenuUpdate);
      window.removeEventListener('storage', handleMenuUpdate);
    };
  }, []);

  const filteredMenuItems = menuItems.filter(item => {
    const matchesCategory = item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const triggerDownloadMenu = () => {
    setIsDownloading(true);
    setDownloadStep('compiling');
    
    // Step 1: Simulated compile
    setTimeout(() => {
      setDownloadStep('ready');
    }, 2000);
  };

  const handlePrintMenu = () => {
    window.print();
  };

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-neutral-950 border-t border-zinc-900">
      {/* Visual glowing elements */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-gold-400/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-accent-gold mb-4">
            <BookOpen className="w-4 h-4" />
            <span className="font-mono text-[10px] uppercase tracking-[4px] font-semibold">Exquisite Gastronomy</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            LAVO Signature Menu
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
            A celebration of deep culinary traditions. Each plate balances royal Awadhi spices with contemporary plating.
          </p>
        </div>

        {/* Dashboard Actions: Search & Categories */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 bg-neutral-900/40 p-4 rounded-2xl border border-zinc-800">
          
          {/* Categories select tab bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full lg:w-auto">
            {(['Starters', 'Main Course', 'Mocktails', 'Desserts'] as MenuItem['category'][]).map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-gold-600 to-accent-gold text-neutral-950 font-bold shadow-md shadow-accent-gold/10'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-neutral-800/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box & Print CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-96 select-none">
            {/* Search input */}
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeCategory}...`}
                className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/50 rounded-xl py-2.5 pl-10 pr-4 text-xs text-zinc-200 outline-none transition-colors placeholder:text-zinc-600"
              />
            </div>

            {/* Quick action button */}
            <button
              onClick={triggerDownloadMenu}
              className="bg-neutral-900 hover:bg-zinc-800 text-accent-gold hover:text-glow-gold rounded-xl py-2.5 px-4 text-xs font-semibold tracking-wider border border-gold-300/10 flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors w-full sm:w-auto justify-center"
            >
              <Download className="w-3.5 h-3.5" />
              Get Digital Card
            </button>
          </div>
        </div>

        {/* Menu Cards List container */}
        <div id="filtered-menu-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[300px]">
          <AnimatePresence mode="popLayout">
            {filteredMenuItems.length > 0 ? (
              filteredMenuItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-glass/30 hover:bg-glass/80 border border-zinc-900 hover:border-gold-300/10 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group shadow-sm"
                >
                  <div>
                    {/* Title + Price */}
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-serif text-lg font-bold text-zinc-100 group-hover:text-accent-gold transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="font-serif text-lg font-bold text-accent-gold tracking-wide">
                        {item.price}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-zinc-400 text-xs md:text-sm font-light leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Tags & Badges */}
                  <div className="flex flex-wrap gap-2 items-center">
                    {item.isPopular && (
                      <span className="inline-flex items-center gap-1 bg-gold-400/20 border border-gold-300/20 px-2 py-0.5 rounded-md text-[10px] font-semibold text-accent-gold uppercase font-mono">
                        <Star className="w-3 h-3 fill-accent-gold" /> Popular
                      </span>
                    )}
                    {item.tags?.map(t => (
                      <span key={t} className="bg-neutral-900 border border-zinc-800 text-zinc-500 text-[10px] uppercase font-mono px-2 py-0.5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-1 md:col-span-2 text-center py-16 text-zinc-500 font-light text-sm">
                No items match your fine-dining filter search. Try searching for other culinary terms.
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating banner to view the rest */}
        <div className="mt-16 text-center select-none">
          <p className="text-zinc-500 text-xs mb-4">
            * We accommodate specific gluten requirements, vegan, and nut-allergy concerns upon prior notification to our captain.
          </p>
          <button
            id="full-menu-download-trigger"
            onClick={triggerDownloadMenu}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-gold-600 to-accent-gold hover:from-accent-gold hover:to-gold-500 text-neutral-950 font-bold uppercase tracking-widest text-[11px] md:text-xs py-4 px-10 rounded-full cursor-pointer shadow-lg hover:shadow-[0_8px_20px_rgba(226,183,110,0.3)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <Download className="w-4 h-4 fill-neutral-950" />
            Download Full Menu Catalog
          </button>
        </div>

        {/* Digital Menu Download Modal */}
        <AnimatePresence>
          {isDownloading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => {
                setIsDownloading(false);
                setDownloadStep('idle');
              }}
            >
              <div
                className="bg-neutral-950 border border-zinc-800 rounded-3xl p-8 max-w-lg w-full text-center relative shadow-3xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Background gold light effect */}
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-48 h-48 bg-accent-gold/10 blur-[80px] rounded-full pointer-events-none"></div>

                {downloadStep === 'compiling' ? (
                  <div className="py-12 flex flex-col items-center">
                    {/* Simulated loading wheel circle */}
                    <div className="relative w-16 h-16 border-2 border-zinc-800 border-t-accent-gold rounded-full animate-spin mb-6"></div>
                    <h3 className="font-serif text-white text-xl font-bold mb-2">Compiling Luxury Menu Card</h3>
                    <p className="text-zinc-400 text-xs font-light max-w-sm">
                      Our live catalog with seasonal desserts is currently being packed in a safe, printable resolution.
                    </p>
                  </div>
                ) : (
                  <div>
                    {/* Success Icon */}
                    <div className="inline-flex items-center justify-center bg-gold-400/15 p-4 rounded-full text-accent-gold mb-6 border border-gold-300/20">
                      <CheckCircle className="w-8 h-8" />
                    </div>

                    <h3 className="font-serif text-white text-2xl font-bold mb-2">LAVO Catalog Ready!</h3>
                    <p className="text-zinc-400 text-xs font-light max-w-sm mx-auto mb-8">
                      Your premium electronic menu card has been successfully compiled. You can directly preview or trigger a browser print view now.
                    </p>

                    {/* Mock printable invoice grid */}
                    <div className="bg-neutral-900 border border-zinc-800 p-6 rounded-xl text-left font-mono text-[11px] text-zinc-300 mb-8 max-h-[160px] overflow-y-auto space-y-2">
                      <p className="border-b border-zinc-800 pb-1.5 font-bold text-accent-gold tracking-wider text-[12px]">LAVO ROOFTOP DINING CAFE</p>
                      <p>Est. 2026 • Lalitpur UP India</p>
                      <p>-----------------------------</p>
                      <p className="font-bold flex justify-between"><span>* Galouti Kebab Nawabi</span> <span>₹525</span></p>
                      <p className="font-bold flex justify-between"><span>* Lalitpur Sunset Sparkler</span> <span>₹245</span></p>
                      <p className="font-bold flex justify-between"><span>* Shahi Rogan Josh</span> <span>₹695</span></p>
                      <p className="font-bold flex justify-between"><span>* Shahi Tukda Gold Chef special</span> <span>₹345</span></p>
                      <p>-----------------------------</p>
                      <p className="text-[10px] text-zinc-500">Includes live performance schedules & VIP suite booking terms.</p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={handlePrintMenu}
                        className="w-full bg-gradient-to-tr from-gold-600 to-accent-gold text-neutral-950 font-bold uppercase tracking-wider py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
                      >
                        <Printer className="w-4 h-4" />
                        Print Menu Spec
                      </button>
                      <button
                        onClick={() => {
                          setIsDownloading(false);
                          setDownloadStep('idle');
                        }}
                        className="w-full bg-neutral-900 text-zinc-400 hover:text-white border border-zinc-800 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Close Preview
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
