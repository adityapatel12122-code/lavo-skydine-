import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Instagram, Send, Mail, Clock, Crown, MessageSquareCode, CheckCircle, ShieldAlert } from 'lucide-react';

export default function ContactFooter() {
  const [inquiry, setInquiry] = React.useState({
    name: '',
    email: '',
    text: ''
  });
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!inquiry.name.trim() || !inquiry.email.trim() || !inquiry.text.trim()) {
      setError('Please yield all query details before submitting.');
      return;
    }

    // Success response trigger
    setSuccess(true);
    setInquiry({ name: '', email: '', text: '' });
    setTimeout(() => setSuccess(false), 8000);
  };

  const handleInstagramLaunch = () => {
    window.open('https://instagram.com/lavo_Lalitpur', '_blank', 'noreferrer,noopener');
  };

  return (
    <section id="contact" className="relative pt-24 bg-neutral-950 border-t border-zinc-900 overflow-hidden">
      
      {/* Decorative ambient spots */}
      <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-gold-400/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 pb-16">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-accent-gold mb-4">
            <MapPin className="w-4 h-4" />
            <span className="font-mono text-[10px] uppercase tracking-[4px] font-semibold">Location & Inquiries</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Find Us At Celestial Heights
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
            Conveniently situated in Lalitpur, Uttar Pradesh. Find parking, operating hours, and drop private booking questions below.
          </p>
        </div>

        {/* Contact Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20">
          
          {/* Column 1: Info Specs & Contact Messaging */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-glass/40 border border-zinc-900 p-8 rounded-3xl relative shadow-xl">
            <div className="space-y-8">
              <h3 className="font-serif text-2xl font-bold text-zinc-100 mb-6 border-b border-zinc-900 pb-3">LAVO Sky Dine</h3>
              
              {/* Address details */}
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 p-2.5 rounded-lg border border-gold-300/10 text-accent-gold shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-zinc-200 font-bold text-sm">Our Grand Spot</h4>
                  <p className="text-zinc-400 text-xs md:text-sm font-light mt-0.5 leading-relaxed">
                    3rd & 4th Floor Skydeck, Talabpura Road, Nazai Bazar, Azadpura, Lalitpur, Uttar Pradesh - 284403, India.
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 p-2.5 rounded-lg border border-gold-300/10 text-accent-gold shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-zinc-200 font-bold text-sm">Operating Hours</h4>
                  <p className="text-zinc-400 text-xs md:text-sm font-light mt-0.5">
                    Monday — Sunday
                  </p>
                  <p className="text-accent-gold text-xs font-mono font-bold mt-0.5">
                    04:00 PM — 12:00 AM (Midnight)
                  </p>
                </div>
              </div>

              {/* Phone Contacts */}
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 p-2.5 rounded-lg border border-gold-300/10 text-accent-gold shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-zinc-200 font-bold text-sm">Priority Concierge</h4>
                  <p className="text-zinc-400 text-xs md:text-sm font-light mt-0.5">
                    Phone & WhatsApp: <a href="tel:+918299550632" className="text-accent-gold font-semibold hover:underline">+91 82995 50632</a>
                  </p>
                  <p className="text-zinc-400 text-xs md:text-sm font-light">
                    Office: <a href="tel:+918299550632" className="text-zinc-500 hover:underline">+91 82995 50632</a>
                  </p>
                </div>
              </div>

              {/* Email details */}
              <div className="flex items-start gap-4">
                <div className="bg-gold-500/10 p-2.5 rounded-lg border border-gold-300/10 text-accent-gold shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-zinc-200 font-bold text-sm">Elite Host Mail</h4>
                  <p className="text-zinc-400 text-xs md:text-sm font-light mt-0.5">
                    <a href="mailto:lavo.lalitpur@gmail.com" className="text-zinc-300 hover:text-accent-gold transition-colors hover:underline">lavo.lalitpur@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Connection Icon buttons */}
            <div className="mt-12 pt-6 border-t border-zinc-900 select-none">
              <span className="block text-zinc-500 font-serif text-xs italic mb-4">Connect Socially</span>
              <button
                onClick={handleInstagramLaunch}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-gold-400/15 border border-zinc-800 hover:border-gold-400/40 text-zinc-200 hover:text-accent-gold py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
              >
                <Instagram className="w-4 h-4 text-purple-400" />
                Follow @lavo_Lalitpur
              </button>
            </div>
          </div>

          {/* Column 2: Interactive inquiry form */}
          <div className="lg:col-span-4 bg-glass border border-zinc-900 p-8 rounded-3xl relative shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-bold text-zinc-100 mb-6 border-b border-zinc-900 pb-3 flex items-center gap-2">
                <MessageSquareCode className="w-5 h-5 text-accent-gold" />
                Query Box
              </h3>
              
              <p className="text-zinc-400 text-xs font-light leading-relaxed mb-6">
                Planning a destination wedding banquet, model photography shoot, or catering function? Leave a quick note.
              </p>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-emerald-500/15 border border-emerald-500/30 rounded-xl p-4 text-xs text-emerald-200 flex items-start gap-2.5 mb-6"
                  >
                    <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-emerald-300">Message Received!</p>
                      <p className="text-zinc-400 mt-1 leading-normal">Our customer relationship lead will verify your details and connect back within 2 business hours.</p>
                    </div>
                  </motion.div>
                )}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-xs text-red-200 flex items-center gap-2.5 mb-6">
                    <ShieldAlert className="w-4.5 h-4.5 text-red-400 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
              </AnimatePresence>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={inquiry.name}
                  onChange={(e) => setInquiry(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-4 text-xs text-zinc-200 placeholder:text-zinc-650 outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={inquiry.email}
                  onChange={(e) => setInquiry(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-4 text-xs text-zinc-200 placeholder:text-zinc-650 outline-none transition-colors"
                />
                <textarea
                  rows={4}
                  placeholder="Let us know what you'd like to ask..."
                  value={inquiry.text}
                  onChange={(e) => setInquiry(prev => ({ ...prev, text: e.target.value }))}
                  className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl p-4 text-xs text-zinc-200 placeholder:text-zinc-650 outline-none transition-colors resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-neutral-900 hover:bg-neutral-850 text-accent-gold hover:text-glow-gold rounded-xl py-3 text-xs font-semibold uppercase tracking-wider border border-gold-300/10 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Forward Inquiry
                </button>
              </form>
            </div>
          </div>

          {/* Column 3: Custom Google Map Canvas */}
          <div className="lg:col-span-4 bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden relative shadow-xl min-h-[350px] flex flex-col justify-between">
            {/* Map Frame iframe */}
            <iframe
              title="LAVO Rooftop Location (Lalitpur, Uttar Pradesh, India) Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14545.92212975878!2d78.40698188166549!3d24.41724458319694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3970b13cf14fe7cf%3A0xe6bf44806a521efd!2sLalitpur%2C%20Uttar%20Pradesh%20284403!5e0!3m2!1sen!2sin!4v1716183020000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '350px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale contrast-125 opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-500 ease-in-out h-full"
            ></iframe>
          </div>

        </div>

      </div>

      {/* Actual Gilded Footer block */}
      <footer className="bg-black py-12 px-6 md:px-12 border-t border-zinc-900 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & brand item */}
          <div 
            className="flex items-center gap-2 cursor-pointer select-none"
            onDoubleClick={() => window.dispatchEvent(new CustomEvent('open-admin-panel'))}
            title="Double-click for stealth options"
          >
            <div className="bg-gradient-to-tr from-gold-600 to-accent-gold p-1 rounded-lg">
              <Crown className="w-4 h-4 text-neutral-950" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif text-xl font-extrabold tracking-widest text-[#e2b76e]">
                LAVO
              </span>
              <span className="font-mono text-[8px] tracking-[3px] text-zinc-500 -mt-1">
                SKY DINE
              </span>
            </div>
          </div>

          {/* Links list */}
          <ul id="footer-menu-links" className="flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs font-mono text-zinc-500 tracking-wider uppercase">
            <li><a href="#hero" className="hover:text-amber-400 transition-colors">Top</a></li>
            <li><a href="#about" className="hover:text-amber-400 transition-colors">Our Story</a></li>
            <li><a href="#menu" className="hover:text-amber-400 transition-colors">Menu Catalog</a></li>
            <li><a href="#reservation" className="hover:text-amber-400 transition-colors">Booking</a></li>
            <li><a href="#contact" className="hover:text-amber-400 transition-colors">Location map</a></li>
          </ul>

          {/* Copy specs */}
          <div className="text-right flex flex-col items-center md:items-end select-none">
            <p className="text-zinc-500 text-[10px] tracking-wider uppercase font-mono">
              Designed for <span className="text-[#e2b76e]">LAVO Sky Dine Lalitpur</span>
            </p>
            <p 
              className="text-zinc-600 text-[9px] mt-1 font-mono cursor-default hover:text-zinc-500/80 transition-colors"
              onDoubleClick={() => window.dispatchEvent(new CustomEvent('open-admin-panel'))}
            >
              © {new Date().getFullYear()} LAVO Inc. All rights of royalty reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
