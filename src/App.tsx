import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import Gallery from './components/Gallery';
import MenuPreview from './components/MenuPreview';
import ReservationForm from './components/ReservationForm';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';
import WhatsAppButton from './components/WhatsAppButton';
import AdminPanel from './components/AdminPanel';

// Import our beautiful custom-generated, photorealistic assets
// @ts-ignore
import rooftopHero from './assets/images/rooftop_hero_1779257585602.png';
// @ts-ignore
import diningTable from './assets/images/dining_table_1779257603931.png';
// @ts-ignore
import gourmetDish from './assets/images/gourmet_dish_1779257625797.png';
// @ts-ignore
import loungeCorner from './assets/images/lounge_corner_1779257645281.png';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = React.useState(false);

  const images = {
    rooftopHero,
    diningTable,
    gourmetDish,
    loungeCorner
  };

  React.useEffect(() => {
    const handleOpenAdmin = () => {
      setIsAdminOpen(true);
    };
    window.addEventListener('open-admin-panel', handleOpenAdmin);
    return () => {
      window.removeEventListener('open-admin-panel', handleOpenAdmin);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-neutral-950 font-sans text-zinc-300 selection:bg-accent-gold selection:text-neutral-950 antialiased overflow-x-hidden selection:text-gold-950">
      
      {/* Golden Sticky Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative">
        {/* Hero Section */}
        <Hero heroImage={rooftopHero} />

        {/* Our Story / About Section */}
        <About aboutImage={diningTable} />

        {/* The Experience / Highlights Section */}
        <Highlights />

        {/* Fine Art Gallery Section */}
        <Gallery images={images} />

        {/* Gastronomy Menu Preview Section */}
        <MenuPreview />

        {/* Dynamic Reservation Section */}
        <ReservationForm />

        {/* Guest Chronicles / Testimonials Section */}
        <Testimonials />

        {/* Map, Inquiries & Footer Section */}
        <ContactFooter />
      </main>

      {/* Floating Concierge WhatsApp Button */}
      <WhatsAppButton />

      {/* Stealth Admin Dashboard Modal */}
      <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}

