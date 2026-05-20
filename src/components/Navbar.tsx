import React from 'react';
import { Menu, X, Crown, CalendarCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Our Story', href: '#about' },
    { label: 'Experience', href: '#highlights' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Menu', href: '#menu' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Location', href: '#contact' },
  ];

  const handleScrollToSegment = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        id="main-navigation"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-neutral-950/85 backdrop-blur-md py-4 border-b border-gold-300/10 shadow-2xl shadow-black/60'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand/Logo */}
          <a
            id="brand-logo"
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToSegment('#hero');
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center bg-gradient-to-tr from-gold-600 to-accent-gold p-1.5 rounded-lg">
              <Crown className="w-5 h-5 text-neutral-950" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl font-extrabold tracking-widest text-accent-gold group-hover:text-glow-gold transition-all duration-300">
                LAVO
              </span>
              <span className="font-mono text-[9px] tracking-[4px] text-zinc-400 uppercase -mt-0.5">
                SKY DINE
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul id="desktop-nav-links" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSegment(link.href);
                  }}
                  className="text-sm font-medium tracking-wide text-zinc-300 hover:text-accent-gold transition-colors duration-300 relative py-1 hover:text-glow-gold group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-accent-gold transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Call To Action Buttons (Desktop) */}
          <div id="desktop-nav-cta" className="hidden lg:flex items-center gap-4">
            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSegment('#reservation');
              }}
              className="bg-gradient-to-r from-gold-600 to-accent-gold hover:from-accent-gold hover:to-gold-500 text-neutral-950 text-xs md:text-sm px-6 py-2.5 rounded-full font-semibold uppercase tracking-wider shadow-[0_4px_16px_rgba(226,183,110,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(226,183,110,0.4)] flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Book A Table
            </a>
          </div>

          {/* Mobile Menu Action Button */}
          <div className="lg:hidden flex items-center">
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-accent-gold p-2 hover:bg-neutral-900 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-30 bg-neutral-950 flex flex-col justify-center px-8 md:px-16"
          >
            {/* Background elements */}
            <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-gold-400/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 bg-gold-500/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="space-y-8 my-auto">
              <div className="flex flex-col gap-6 md:gap-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleScrollToSegment(link.href);
                      }}
                      className="font-serif text-3xl md:text-4xl text-zinc-300 hover:text-accent-gold hover:text-glow-gold transition-colors duration-300 block"
                    >
                      {link.label}
                    </a>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-6"
              >
                <a
                  href="#reservation"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSegment('#reservation');
                  }}
                  className="w-full text-center block bg-gradient-to-r from-gold-600 to-accent-gold text-neutral-950 font-bold uppercase tracking-widest py-4 rounded-xl shadow-lg text-sm"
                >
                  Book A Table
                </a>
              </motion.div>
            </div>

            <div className="py-8 border-t border-zinc-800 text-center">
              <p className="text-zinc-500 text-xs tracking-wider">
                LAVO SKY DINE • LALITPUR, UTTAR PRADESH
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
