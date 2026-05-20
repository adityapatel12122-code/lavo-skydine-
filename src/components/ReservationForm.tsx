import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Reservation } from '../types';
import { Calendar, User, Phone, Users, Clock, Sparkles, MapPin, CheckCircle, Ticket, Trash2, ShieldAlert } from 'lucide-react';

export default function ReservationForm() {
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: 2,
    seatingArea: 'Rooftop Edge (Starry View)' as Reservation['seatingArea'],
    specialRequests: ''
  });

  const [reservations, setReservations] = React.useState<Reservation[]>([]);
  const [successBooking, setSuccessBooking] = React.useState<Reservation | null>(null);
  const [errorMessage, setErrorMessage] = React.useState('');

  // Load existing reservations from localStorage on mount
  React.useEffect(() => {
    try {
      const stored = localStorage.getItem('lavo_reservations');
      if (stored) {
        setReservations(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed reading reservations from storage:', e);
    }
  }, []);

  // Save reservations helper
  const saveReservationsToStorage = (updatedList: Reservation[]) => {
    try {
      localStorage.setItem('lavo_reservations', JSON.stringify(updatedList));
      setReservations(updatedList);
    } catch (e) {
      console.error('Failed saving reservations:', e);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? Number(value) : value
    }));
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Quick basic validation
    if (!formData.name.trim()) {
      setErrorMessage('Please provide an elegant guest name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMessage('Please yield an authentic 10-digit phone number.');
      return;
    }
    if (!formData.date) {
      setErrorMessage('Please select a luxurious evening date.');
      return;
    }

    const newBooking: Reservation = {
      id: 'LAVO-' + Math.floor(100000 + Math.random() * 90000),
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      seatingArea: formData.seatingArea,
      specialRequests: formData.specialRequests.trim(),
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newBooking, ...reservations];
    saveReservationsToStorage(updated);
    setSuccessBooking(newBooking);

    // Reset Form Input
    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '19:00',
      guests: 2,
      seatingArea: 'Rooftop Edge (Starry View)',
      specialRequests: ''
    });

    // Auto clear success card banner in 30 seconds
  };

  const handleDeleteBooking = (id: string) => {
    const updated = reservations.filter(res => res.id !== id);
    saveReservationsToStorage(updated);
    if (successBooking?.id === id) {
      setSuccessBooking(null);
    }
  };

  return (
    <section id="reservation" className="relative py-24 md:py-32 bg-neutral-950 border-t border-zinc-900">
      {/* Visual Ambient Blur circles */}
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-gold-600/5 blur-[125px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-400/20 px-3 py-1 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></span>
            <span className="font-mono text-[10px] uppercase tracking-[3px] text-accent-gold font-semibold">
              Live Table Reservation
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Secure Your Elite Sitting
          </h2>
          <p className="text-zinc-400 text-sm md:text-base font-light leading-relaxed">
            Specify your desired slot, choose from themed layouts, and notify our concierge of special triggers or preferences.
          </p>
        </div>

        {/* Section Body Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Form elements */}
          <div className="lg:col-span-7 bg-glass border border-zinc-800 p-8 md:p-10 rounded-3xl relative shadow-2xl">
            {/* Form decorative background pattern */}
            <div className="absolute top-4 right-4 pointer-events-none text-zinc-800 opacity-20">
              <Sparkles className="w-16 h-16" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-zinc-100 mb-8 border-b border-zinc-900 pb-4">
              Enter Seating Specifications
            </h3>

            {/* Error notifications */}
            {errorMessage && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-xs text-red-200 flex items-center gap-2.5 mb-6">
                <ShieldAlert className="w-4.5 h-4.5 text-red-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmitBooking} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Guest Name */}
                <div className="relative">
                  <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Primary Host Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Aditya Patel"
                      className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-11 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-650 outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Contact Phone */}
                <div className="relative">
                  <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Concierge Mobile Contact
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-11 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-650 outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Booking Date */}
                <div className="relative">
                  <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Calendar Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-11 text-xs md:text-sm text-zinc-200 outline-none transition-colors [color-scheme:dark]"
                      required
                    />
                  </div>
                </div>

                {/* Booking Time */}
                <div className="relative">
                  <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Sitting Hour
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-11 text-xs md:text-sm text-zinc-200 outline-none transition-colors cursor-pointer appearance-none"
                    >
                      <option value="17:00">05:00 PM (Sunset)</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="19:00">07:00 PM (Golden Dusk)</option>
                      <option value="20:00">08:00 PM (Prime Hour)</option>
                      <option value="21:00">09:00 PM</option>
                      <option value="22:00">10:00 PM (Midnight Starlight)</option>
                    </select>
                  </div>
                </div>

                {/* Guests Counter */}
                <div className="relative">
                  <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    Number of Guests
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="number"
                      name="guests"
                      min="1"
                      max="20"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-11 text-xs md:text-sm text-zinc-200 outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Seating Area Selection */}
              <div className="relative">
                <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Preferred Luxury Lounge Area
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <select
                    name="seatingArea"
                    value={formData.seatingArea}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3 px-11 text-xs md:text-sm text-zinc-200 outline-none transition-colors cursor-pointer appearance-none"
                  >
                    <option value="Rooftop Edge (Starry View)">Rooftop Edge (360° Starry Skyline Vistas)</option>
                    <option value="Golden Lounge (Live Music Area)">Golden Lounge (Close to Center Stage Live Performance)</option>
                    <option value="Private VIP Cabana">Private VIP Botanical Cabanas (Pre-gated Suite)</option>
                    <option value="Standard Dining Area">Standard Open Family Dining Deck</option>
                  </select>
                </div>
              </div>

              {/* Special instructions */}
              <div className="relative">
                <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Special Arrangements / Celebration Themes
                </label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="e.g. Wedding Anniversary setup, heavy rose petals bed, live card arrangements, cold spark fireworks..."
                  className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl p-4 text-xs md:text-sm text-zinc-200 placeholder:text-zinc-600 outline-none transition-colors resize-none"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                id="booking-submit-button"
                className="w-full bg-gradient-to-r from-gold-600 to-accent-gold hover:from-accent-gold hover:to-gold-500 text-neutral-950 font-bold uppercase tracking-widest py-4 rounded-xl cursor-pointer shadow-md hover:shadow-[0_8px_25px_rgba(226,183,110,0.35)] transition-all duration-300 transform active:scale-[0.98] text-xs md:text-sm flex items-center justify-center gap-2"
              >
                Assemble Reservation Entry
              </button>

            </form>
          </div>

          {/* Right Column: Active Tickets & Success Cards */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Real-time ticket overlay */}
            <AnimatePresence mode="popLayout">
              {successBooking && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  className="bg-gradient-to-br from-neutral-950 to-neutral-900 border border-gold-400/30 p-6 rounded-3xl relative overflow-hidden shadow-2xl shadow-accent-gold/10"
                >
                  {/* Glowing background highlights */}
                  <div className="absolute top-1/2 right-0 -translate-y-1/2 w-20 h-20 bg-accent-gold/10 blur-xl rounded-full"></div>

                  <div className="flex items-center gap-3 text-accent-gold mb-4 border-b border-zinc-800 pb-3">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <span className="font-mono text-xs uppercase tracking-widest font-bold">LAVO TICKET ISSUED</span>
                  </div>

                  {/* Aesthetic Ticket shape */}
                  <div className="bg-neutral-950 border border-dashed border-zinc-800 rounded-2xl p-5 relative select-none">
                    
                    {/* Circle side cuts to look like physical cinema ticket */}
                    <div className="absolute top-1/2 -left-3.5 -translate-y-1/2 w-7 h-7 bg-neutral-900 border-r border-zinc-800 rounded-full"></div>
                    <div className="absolute top-1/2 -right-3.5 -translate-y-1/2 w-7 h-7 bg-neutral-900 border-l border-zinc-800 rounded-full flex justify-end"></div>

                    <div className="text-center pb-4 mb-4 border-b border-zinc-800">
                      <p className="font-serif italic text-sm text-zinc-500">Welcome To Celestial Heights</p>
                      <h4 className="font-serif text-2xl font-black text-accent-gold tracking-widest mt-0.5">{successBooking.id}</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">GUEST</span>
                        <span className="text-zinc-200 font-bold truncate max-w-[125px] block">{successBooking.name}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">TABLE SPEC</span>
                        <span className="text-zinc-100 block font-bold truncate">{successBooking.guests} Elite Guests</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">DATE VISITING</span>
                        <span className="text-zinc-200 font-bold block">{successBooking.date}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[9px] uppercase">SITTING HOUR</span>
                        <span className="text-zinc-200 font-bold block">{successBooking.time}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-zinc-900 text-center text-[10px] text-zinc-400 font-sans tracking-wide">
                      <span className="block font-semibold text-accent-gold">{successBooking.seatingArea}</span>
                      {successBooking.specialRequests && (
                        <p className="italic text-zinc-500 mt-1 truncate">"{successBooking.specialRequests}"</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-zinc-500 text-[10px] font-mono">Status: Confirmed ✓</span>
                    <button
                      onClick={() => setSuccessBooking(null)}
                      className="text-zinc-400 hover:text-white font-mono text-[10px] uppercase tracking-wider underline cursor-pointer"
                    >
                      Hide Receipt
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* List of active bookings with details */}
            <div className="bg-glass border border-zinc-900 p-6 rounded-3xl relative shadow-xl">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-zinc-900">
                <div className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-accent-gold" />
                  <h4 className="font-serif text-lg font-bold text-zinc-200">Active Bookings ({reservations.length})</h4>
                </div>
                {reservations.length > 0 && <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>}
              </div>

              {reservations.length > 0 ? (
                <div className="max-h-[350px] overflow-y-auto space-y-4 pr-1 scrollbar-thin">
                  {reservations.map(res => (
                    <div
                      key={res.id}
                      className="bg-neutral-900/60 border border-zinc-800 hover:border-gold-300/10 p-4 rounded-2xl flex items-start justify-between gap-4 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-mono text-[10px] font-bold text-accent-gold tracking-widest">{res.id}</span>
                          <span className="bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">Confirmed</span>
                        </div>
                        <h5 className="font-serif font-bold text-zinc-100 text-sm truncate">{res.name}</h5>
                        
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-[10px] text-zinc-400 font-mono">
                          <p>📅 {res.date}</p>
                          <p>⏰ {res.time}</p>
                          <p>👥 {res.guests} Pax</p>
                          <p className="truncate text-accent-gold block col-span-2">📍 {res.seatingArea.split(' (')[0]}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteBooking(res.id)}
                        className="text-zinc-600 hover:text-red-400 p-2 rounded-lg bg-neutral-950/40 hover:bg-neutral-950 cursor-pointer transition-colors"
                        title="Cancel Booking"
                        aria-label="Cancel table reservation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <div className="inline-flex items-center justify-center p-3 rounded-full bg-neutral-900 text-zinc-600 mb-3">
                    <Ticket className="w-6 h-6" />
                  </div>
                  <p className="text-zinc-500 text-xs font-light">No bookings scheduled yet under your local profile. Enter details block to create a seat pass.</p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
