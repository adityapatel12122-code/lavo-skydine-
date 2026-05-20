import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, KeyRound, ShieldAlert, X, Settings, Database, 
  Plus, Edit2, Trash2, RotateCcw, Check, Clock, Users, Calendar, Utensils, Award
} from 'lucide-react';
import { MenuItem, Reservation } from '../types';
import { getMenuItems, saveMenuItems, DEFAULT_MENU } from '../data';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [password, setPassword] = React.useState('');
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [loginError, setLoginError] = React.useState('');
  
  const [activeTab, setActiveTab] = React.useState<'bookings' | 'menu'>('bookings');
  const [reservations, setReservations] = React.useState<Reservation[]>([]);
  const [menuItems, setMenuItems] = React.useState<MenuItem[]>([]);
  
  // Menu form state
  const [isEditingItem, setIsEditingItem] = React.useState<string | null>(null); // 'new' or id
  const [menuForm, setMenuForm] = React.useState({
    name: '',
    description: '',
    price: '',
    category: 'Starters' as MenuItem['category'],
    isPopular: false,
    tagsString: ''
  });

  // Check persistent authentication session (so refreshing during admin tasks doesn't lock them out instantly)
  React.useEffect(() => {
    if (isOpen) {
      const auth = sessionStorage.getItem('lavo_admin_authenticated');
      if (auth === 'true') {
        setIsAuthenticated(true);
      }
      loadDatabase();
    }
  }, [isOpen]);

  const loadDatabase = () => {
    // Load Bookings
    try {
      const storedBookings = localStorage.getItem('lavo_reservations');
      if (storedBookings) {
        setReservations(JSON.parse(storedBookings));
      } else {
        setReservations([]);
      }
    } catch (e) {
      console.error(e);
    }

    // Load Menu
    setMenuItems(getMenuItems());
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (password === '9956953434a') {
      setIsAuthenticated(true);
      sessionStorage.setItem('lavo_admin_authenticated', 'true');
      setPassword('');
      loadDatabase();
    } else {
      setLoginError('Invalid royal signature pattern.');
      // Shake animation effect feel
      setTimeout(() => setLoginError(''), 3000);
    }
  };

  const handleLogOut = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('lavo_admin_authenticated');
  };

  // ----------------------------------------------------
  // BOOKINGS ADMINISTRATIVE ACTIONS
  // ----------------------------------------------------
  const toggleBookingStatus = (id: string) => {
    const updated = reservations.map(res => {
      if (res.id === id) {
        return {
          ...res,
          status: (res.status === 'Confirmed' ? 'Pending' : 'Confirmed') as Reservation['status']
        };
      }
      return res;
    });
    setReservations(updated);
    localStorage.setItem('lavo_reservations', JSON.stringify(updated));
    // Trigger update cross component
    window.dispatchEvent(new Event('lavo_reservations_updated'));
  };

  const deleteBooking = (id: string) => {
    if (window.confirm(`Are you sure you want to discard booking entry ${id}?`)) {
      const updated = reservations.filter(res => res.id !== id);
      setReservations(updated);
      localStorage.setItem('lavo_reservations', JSON.stringify(updated));
      window.dispatchEvent(new Event('lavo_reservations_updated'));
    }
  };

  const clearAllBookings = () => {
    if (window.confirm('CRITICAL WARN: Are you absolutely sure you want to clear ALL booking records from storage?')) {
      setReservations([]);
      localStorage.removeItem('lavo_reservations');
      window.dispatchEvent(new Event('lavo_reservations_updated'));
    }
  };

  // ----------------------------------------------------
  // MENU ADMINISTRATIVE ACTIONS
  // ----------------------------------------------------
  const startNewItemForm = () => {
    setMenuForm({
      name: '',
      description: '',
      price: '₹',
      category: 'Starters',
      isPopular: false,
      tagsString: ''
    });
    setIsEditingItem('new');
  };

  const startEditItemForm = (item: MenuItem) => {
    setMenuForm({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      isPopular: !!item.isPopular,
      tagsString: item.tags ? item.tags.join(', ') : ''
    });
    setIsEditingItem(item.id);
  };

  const handleSaveMenuForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuForm.name.trim() || !menuForm.price.trim()) return;

    // Process tag clean string
    const cleanedTags = menuForm.tagsString
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    let updatedList: MenuItem[] = [];

    if (isEditingItem === 'new') {
      const newItem: MenuItem = {
        id: 'user-m-' + Date.now(),
        name: menuForm.name.trim(),
        description: menuForm.description.trim(),
        price: menuForm.price.trim(),
        category: menuForm.category,
        isPopular: menuForm.isPopular,
        tags: cleanedTags.length > 0 ? cleanedTags : undefined
      };
      updatedList = [newItem, ...menuItems];
    } else {
      updatedList = menuItems.map(item => {
        if (item.id === isEditingItem) {
          return {
            ...item,
            name: menuForm.name.trim(),
            description: menuForm.description.trim(),
            price: menuForm.price.trim(),
            category: menuForm.category,
            isPopular: menuForm.isPopular,
            tags: cleanedTags.length > 0 ? cleanedTags : undefined
          };
        }
        return item;
      });
    }

    setMenuItems(updatedList);
    saveMenuItems(updatedList);
    setIsEditingItem(null);
    
    // Broadcast of update
    window.dispatchEvent(new Event('lavo_menu_updated'));
  };

  const deleteMenuItem = (id: string) => {
    if (window.confirm('Delete this culinary masterpiece item from menu catalog?')) {
      const updated = menuItems.filter(item => item.id !== id);
      setMenuItems(updated);
      saveMenuItems(updated);
      window.dispatchEvent(new Event('lavo_menu_updated'));
    }
  };

  const resetMenuToDefault = () => {
    if (window.confirm('Reset catalog? This overwrites all custom items back to initial chef specialties.')) {
      setMenuItems(DEFAULT_MENU);
      saveMenuItems(DEFAULT_MENU);
      window.dispatchEvent(new Event('lavo_menu_updated'));
    }
  };

  // Helper calculation specs
  const totalGuests = reservations.reduce((acc, curr) => acc + (curr.guests || 0), 0);
  const pendingBookings = reservations.filter(res => res.status === 'Pending').length;
  const confirmedBookings = reservations.filter(res => res.status === 'Confirmed').length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-neutral-950/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          {/* Main Panel Box */}
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-neutral-900 border border-zinc-800 rounded-3xl w-full max-w-6xl shadow-3xl text-zinc-100 flex flex-col my-8 overflow-hidden max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header branding band banner */}
            <div className="bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border-b border-zinc-800 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-gold-600 to-accent-gold p-2 rounded-xl text-neutral-950">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold tracking-wide flex items-center gap-2">
                    LAVO Elite Management Portal
                    {isAuthenticated && <span className="bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 text-[9px] uppercase font-mono py-0.5 px-2 rounded-full font-bold">Authorized</span>}
                  </h2>
                  <p className="text-zinc-500 text-[10px] tracking-widest uppercase font-mono">Stealth Admin Console • 2026</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="text-zinc-400 hover:text-white p-2 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer"
                title="Exit Console"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* UN-AUTHENTICATED: Code Password block */}
            {!isAuthenticated ? (
              <div className="p-8 md:p-12 max-w-md mx-auto w-full text-center py-20">
                <div className="w-16 h-16 bg-neutral-950/80 rounded-full border border-zinc-800 flex items-center justify-center mx-auto mb-6 text-accent-gold">
                  <Lock className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-2">Security Verification Required</h3>
                <p className="text-zinc-400 text-xs font-light mb-8 max-w-sm mx-auto leading-relaxed">
                  Authentication is restricted. Access requires signing key clearance signature.
                </p>

                {loginError && (
                  <motion.div 
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="mb-6 p-4 rounded-xl bg-red-950/30 border border-red-500/20 text-red-300 text-xs flex items-center gap-2.5 justify-center"
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{loginError}</span>
                  </motion.div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div className="relative">
                    <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter Admin Auth Signature Key"
                      className="w-full bg-neutral-950 border border-zinc-800 focus:border-accent-gold/40 rounded-xl py-3.5 pl-12 pr-4 text-xs font-mono text-center tracking-widest outline-none transition-colors text-zinc-100"
                      autoFocus
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-gold-600 to-accent-gold hover:from-accent-gold hover:to-gold-500 text-neutral-950 font-bold uppercase tracking-widest py-3.5 rounded-xl cursor-pointer text-xs"
                  >
                    Transmit Authorization Key
                  </button>
                </form>
              </div>
            ) : (
              // AUTHENTICATED: Master Admin dashboard Panel
              <div className="flex flex-col flex-1 overflow-hidden">
                
                {/* Navbar Sub-tabs header */}
                <div className="bg-neutral-900 border-b border-zinc-800 px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setActiveTab('bookings'); setIsEditingItem(null); }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-colors cursor-pointer flex items-center gap-2 ${
                        activeTab === 'bookings'
                          ? 'bg-neutral-950 text-accent-gold border border-gold-300/10'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      Live Bookings ({reservations.length})
                    </button>
                    <button
                      onClick={() => { setActiveTab('menu'); setIsEditingItem(null); }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wider transition-colors cursor-pointer flex items-center gap-2 ${
                        activeTab === 'menu'
                          ? 'bg-neutral-950 text-accent-gold border border-gold-300/10'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Utensils className="w-4 h-4" />
                      Artisanal Food Menu ({menuItems.length})
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleLogOut}
                      className="text-zinc-500 hover:text-red-400 font-mono text-[10px] uppercase tracking-wider underline cursor-pointer"
                    >
                      Log Out Control
                    </button>
                  </div>
                </div>

                {/* Dashboard content wrapper element */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8">
                  
                  {/* TAB 1: RESERVATIONS VISUALIZER */}
                  {activeTab === 'bookings' && (
                    <div className="space-y-8">
                      {/* Booking Analytics specs cards */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-neutral-950 p-4 rounded-2xl border border-zinc-800">
                          <span className="text-zinc-500 text-[9px] uppercase tracking-wider block mb-1">Total Passings</span>
                          <span className="font-serif text-2xl font-bold">{reservations.length}</span>
                        </div>
                        <div className="bg-neutral-950 p-4 rounded-2xl border border-zinc-800">
                          <span className="text-zinc-500 text-[9px] uppercase tracking-wider block mb-1">Total Seats Reserved</span>
                          <span className="font-serif text-2xl font-bold text-accent-gold">{totalGuests} <span className="text-xs text-zinc-500 font-sans">Pax</span></span>
                        </div>
                        <div className="bg-neutral-950 p-4 rounded-2xl border border-zinc-800">
                          <span className="text-emerald-500/80 text-[9px] uppercase tracking-wider block mb-1">Confirmed Seats</span>
                          <span className="font-serif text-2xl font-bold text-emerald-400">{confirmedBookings}</span>
                        </div>
                        <div className="bg-neutral-950 p-4 rounded-2xl border border-zinc-800">
                          <span className="text-zinc-500 text-[9px] uppercase tracking-wider block mb-1">Pending Seats</span>
                          <span className="font-serif text-2xl font-bold text-yellow-400">{pendingBookings}</span>
                        </div>
                      </div>

                      {/* Header controller controls */}
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                        <h3 className="font-serif text-lg font-bold">Comprehensive Booking Ledger</h3>
                        {reservations.length > 0 && (
                          <button
                            onClick={clearAllBookings}
                            className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-550/20 px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider cursor-pointer flex items-center gap-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Purge Bookings
                          </button>
                        )}
                      </div>

                      {/* Bookings table list detail layout */}
                      {reservations.length > 0 ? (
                        <div className="space-y-4">
                          {reservations.map(res => (
                            <div 
                              key={res.id}
                              className="bg-neutral-950/60 hover:bg-neutral-950 border border-zinc-800/80 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-6"
                            >
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-accent-gold tracking-widest bg-neutral-950 border border-zinc-800 px-2 py-0.5 rounded">{res.id}</span>
                                  <button
                                    onClick={() => toggleBookingStatus(res.id)}
                                    className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-mono cursor-pointer transition-colors ${
                                      res.status === 'Confirmed'
                                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-550/20'
                                        : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 hover:bg-yellow-550/20'
                                    }`}
                                  >
                                    {res.status}
                                  </button>
                                  <span className="text-[10px] text-zinc-500 font-mono">Logged: {new Date(res.createdAt).toLocaleDateString()}</span>
                                </div>
                                <h4 className="font-serif text-base font-bold text-white">{res.name}</h4>
                                <p className="text-zinc-405 text-xs text-accent-gold">Seat: <span className="font-semibold">{res.seatingArea}</span></p>
                                {res.specialRequests && <p className="text-xs italic text-zinc-500 bg-neutral-900/50 p-2.5 rounded-xl border border-zinc-800/40">Request: "{res.specialRequests}"</p>}
                              </div>

                              <div className="flex items-center gap-6 justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0 border-zinc-900">
                                <div className="grid grid-cols-3 gap-x-4 gap-y-1 text-xs font-mono text-zinc-450">
                                  <div>
                                    <span className="text-[8px] text-zinc-500 block uppercase">PHONE</span>
                                    <a href={`tel:${res.phone}`} className="text-zinc-300 hover:underline">{res.phone}</a>
                                  </div>
                                  <div>
                                    <span className="text-[8px] text-zinc-500 block uppercase">DATE</span>
                                    <span className="font-bold text-zinc-300">{res.date}</span>
                                  </div>
                                  <div>
                                    <span className="text-[8px] text-zinc-500 block uppercase">TIME / PAX</span>
                                    <span className="font-bold text-zinc-300">{res.time} ({res.guests} Pax)</span>
                                  </div>
                                </div>

                                <div className="flex gap-2">
                                  <button
                                    onClick={() => toggleBookingStatus(res.id)}
                                    className="p-2.5 rounded-xl bg-neutral-900 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 cursor-pointer transition-colors"
                                    title="Toggle Confirmation Status"
                                  >
                                    <Check className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => deleteBooking(res.id)}
                                    className="p-2.5 rounded-xl bg-neutral-900 border border-zinc-800 text-zinc-400 hover:text-red-400 hover:border-red-500/30 cursor-pointer transition-colors"
                                    title="Discard Booking"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-20 bg-neutral-950/35 border border-dashed border-zinc-800 rounded-3xl">
                          <Users className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                          <h4 className="font-serif text-lg font-bold mb-1">Passings Register Bare</h4>
                          <p className="text-zinc-500 text-xs font-light max-w-sm mx-auto leading-relaxed">
                            There are currently no luxury table sittings reserved on this device profile. Add bookings from the front desk UI.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: MENU ITEMS ARTISAN EDITOR */}
                  {activeTab === 'menu' && (
                    <div className="space-y-8">
                      
                      {/* Controller header actions */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-3 border-b border-zinc-800">
                        <div>
                          <h3 className="font-serif text-lg font-bold">Artisanal Food & Beverage Inventory</h3>
                          <p className="text-zinc-500 text-xs mt-0.5">Edit live listings presented instantly to guests.</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={resetMenuToDefault}
                            className="bg-neutral-950 hover:bg-zinc-900 text-zinc-400 px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer flex items-center gap-1.5 border border-zinc-850"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Reset Presets
                          </button>
                          <button
                            onClick={startNewItemForm}
                            className="bg-gradient-to-r from-gold-600 to-accent-gold text-neutral-950 font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider cursor-pointer flex items-center gap-1.5 shadow-md"
                          >
                            <Plus className="w-4 h-4" />
                            Add Masterpiece
                          </button>
                        </div>
                      </div>

                      {/* INLINE EDIT FORM SHEET OVERLAY: Opens inline when item editing state not null */}
                      {isEditingItem !== null && (
                        <motion.form 
                          onSubmit={handleSaveMenuForm}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="bg-neutral-950 border border-gold-300/20 p-6 rounded-2xl space-y-6"
                        >
                          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                            <h4 className="font-serif font-bold text-accent-gold flex items-center gap-2">
                              {isEditingItem === 'new' ? <Plus className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                              {isEditingItem === 'new' ? 'Engrave New Masterpiece Dish' : 'Sculpt Existing Culinary Spec'}
                            </h4>
                            <button
                              type="button"
                              onClick={() => setIsEditingItem(null)}
                              className="text-zinc-500 hover:text-white cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Dish Name */}
                            <div>
                              <label className="block text-zinc-400 text-[10px] font-semibold uppercase tracking-wider mb-2">Display Name</label>
                              <input
                                type="text"
                                required
                                value={menuForm.name}
                                onChange={(e) => setMenuForm({...menuForm, name: e.target.value})}
                                placeholder="e.g. Royal Lalitpuri Kofta"
                                className="w-full bg-neutral-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-accent-gold text-white"
                              />
                            </div>

                            {/* Dish Price */}
                            <div>
                              <label className="block text-zinc-400 text-[10px] font-semibold uppercase tracking-wider mb-2">Price Label</label>
                              <input
                                type="text"
                                required
                                value={menuForm.price}
                                onChange={(e) => setMenuForm({...menuForm, price: e.target.value})}
                                placeholder="e.g. ₹495"
                                className="w-full bg-neutral-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-accent-gold text-white font-mono"
                              />
                            </div>

                            {/* Category Selection */}
                            <div>
                              <label className="block text-zinc-400 text-[10px] font-semibold uppercase tracking-wider mb-2">Menu Segment Category</label>
                              <select
                                value={menuForm.category}
                                onChange={(e) => setMenuForm({...menuForm, category: e.target.value as MenuItem['category']})}
                                className="w-full bg-neutral-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-accent-gold text-white"
                              >
                                <option value="Starters">Starters</option>
                                <option value="Main Course">Main Course</option>
                                <option value="Mocktails">Mocktails</option>
                                <option value="Desserts">Desserts</option>
                              </select>
                            </div>
                          </div>

                          {/* Description */}
                          <div>
                            <label className="block text-zinc-400 text-[10px] font-semibold uppercase tracking-wider mb-2">Artisan Flavor Profile Description</label>
                            <input
                              type="text"
                              value={menuForm.description}
                              onChange={(e) => setMenuForm({...menuForm, description: e.target.value})}
                              placeholder="Describe spices, slow-cooking techniques, and garnishing details elegantly."
                              className="w-full bg-neutral-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-accent-gold text-white"
                            />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                            {/* Tags String */}
                            <div>
                              <label className="block text-zinc-400 text-[10px] font-semibold uppercase tracking-wider mb-2">Artisan Tags (Comma separated)</label>
                              <input
                                type="text"
                                value={menuForm.tagsString}
                                onChange={(e) => setMenuForm({...menuForm, tagsString: e.target.value})}
                                placeholder="e.g. Chef Choice, Traditional, Gluten Free, Vegetarian"
                                className="w-full bg-neutral-900 border border-zinc-800 rounded-xl py-2.5 px-3 text-xs outline-none focus:border-accent-gold text-white"
                              />
                            </div>

                            {/* Checkbox Popular */}
                            <div className="flex items-center gap-3 pt-4 select-none">
                              <input
                                type="checkbox"
                                id="isPopularCheckbox"
                                checked={menuForm.isPopular}
                                onChange={(e) => setMenuForm({...menuForm, isPopular: e.target.checked})}
                                className="w-4 h-4 rounded border-zinc-850 accent-accent-gold cursor-pointer"
                              />
                              <label htmlFor="isPopularCheckbox" className="text-zinc-300 text-xs font-semibold cursor-pointer flex items-center gap-1">
                                Mark as "Popular Recommendation" <Award className="w-3.5 h-3.5 text-accent-gold fill-accent-gold" />
                              </label>
                            </div>
                          </div>

                          <div className="flex justify-end gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => setIsEditingItem(null)}
                              className="bg-neutral-900 hover:bg-neutral-800 text-zinc-400 py-2.5 px-4 rounded-xl text-xs font-semibold cursor-pointer"
                            >
                              Discard Draft
                            </button>
                            <button
                              type="submit"
                              className="bg-gradient-to-r from-gold-600 to-accent-gold text-neutral-950 font-bold py-2.5 px-6 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-md"
                            >
                              Save Masterpiece
                            </button>
                          </div>
                        </motion.form>
                      )}

                      {/* Menu List of items categorized */}
                      <div className="space-y-8">
                        {(['Starters', 'Main Course', 'Mocktails', 'Desserts'] as MenuItem['category'][]).map(cat => {
                          const itemsOfCat = menuItems.filter(item => item.category === cat);
                          return (
                            <div key={cat} className="space-y-3">
                              <h4 className="font-serif text-sm font-bold text-accent-gold uppercase tracking-wider border-b border-zinc-800 pb-1.5 flex items-center justify-between">
                                <span>{cat} Inventory</span>
                                <span className="bg-neutral-950 text-zinc-500 font-mono text-[9px] px-2 py-0.5 rounded-full border border-zinc-850">{itemsOfCat.length} items</span>
                              </h4>

                              {itemsOfCat.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  {itemsOfCat.map(item => (
                                    <div 
                                      key={item.id}
                                      className="bg-neutral-950/40 hover:bg-neutral-950/80 border border-zinc-850/80 p-4 rounded-xl flex items-start justify-between gap-4 transition-colors"
                                    >
                                      <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                          <span className="font-serif text-sm font-bold text-white">{item.name}</span>
                                          <span className="font-mono text-xs font-bold text-accent-gold">{item.price}</span>
                                          {item.isPopular && <Award className="w-3.5 h-3.5 text-accent-gold fill-accent-gold" title="Popular" />}
                                        </div>
                                        <p className="text-[11px] text-zinc-450 font-light leading-relaxed truncate max-w-sm md:max-w-md">{item.description}</p>
                                        
                                        {/* Tag list */}
                                        {item.tags && item.tags.length > 0 && (
                                          <div className="flex flex-wrap gap-1.5 pt-1">
                                            {item.tags.map(t => (
                                              <span key={t} className="bg-neutral-900 text-zinc-500 font-mono text-[8px] px-1.5 rounded border border-zinc-800">{t}</span>
                                            ))}
                                          </div>
                                        )}
                                      </div>

                                      <div className="flex gap-1.5">
                                        <button
                                          onClick={() => startEditItemForm(item)}
                                          className="p-1.5 bg-neutral-900 hover:bg-neutral-850 text-zinc-400 hover:text-white rounded border border-zinc-800 cursor-pointer"
                                          title="Edit details"
                                        >
                                          <Edit2 className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                          onClick={() => deleteMenuItem(item.id)}
                                          className="p-1.5 bg-neutral-900 hover:bg-neutral-850 text-zinc-400 hover:text-red-400 rounded border border-zinc-800 cursor-pointer"
                                          title="Delete item"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-zinc-600 text-xs italic py-3 pl-2">No masterpieces cataloged under this segment.</p>
                              )}
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  )}

                </div>

              </div>
            )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
