import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = React.useState(false);

  React.useEffect(() => {
    // Show a small tooltip greeting after 3 seconds, then hide after 8
    const timer1 = setTimeout(() => setShowTooltip(true), 3000);
    const timer2 = setTimeout(() => setShowTooltip(false), 9000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleWhatsAppRedirect = () => {
    const phoneNumber = "918299550632"; // Updated Indian contact number
    const text = encodeURIComponent(
      "Greetings! I would like to book a luxury dining experience at LAVO Rooftop Restaurant, Lalitpur UP India."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="floating-whatsapp-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            id="whatsapp-tooltip"
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="bg-glass-heavy border border-gold-300/20 text-gold-100 text-xs py-2 px-4 rounded-xl shadow-2xl max-w-xs text-center"
            onClick={handleWhatsAppRedirect}
            role="button"
          >
            <p className="font-medium text-accent-gold mb-0.5">✨ WhatsApp Booking</p>
            <p className="opacity-80 text-[11px]">Chat with our concierge for instant VIP seating setups!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        id="whatsapp-trigger"
        onClick={handleWhatsAppRedirect}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="bg-gradient-to-tr from-gold-600 to-accent-gold text-neutral-950 p-4 rounded-full shadow-[0_0_25px_rgba(226,183,110,0.5)] cursor-pointer relative group flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_35px_rgba(226,183,110,0.8)]"
        aria-label="Book a table via WhatsApp"
      >
        <span className="absolute inset-0 rounded-full animate-ping bg-accent-gold/40 opacity-75 group-hover:opacity-100"></span>
        <MessageCircle className="w-6 h-6 fill-neutral-950 group-hover:rotate-12 transition-transform duration-300" />
      </motion.button>
    </div>
  );
}
