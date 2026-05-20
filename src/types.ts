export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Starters' | 'Main Course' | 'Mocktails' | 'Desserts';
  isPopular?: boolean;
  tags?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  date: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'Rooftop Edge (Starry View)' | 'Golden Lounge (Live Music Area)' | 'Private VIP Cabana' | 'Standard Dining Area';
  specialRequests?: string;
  status: 'Confirmed' | 'Pending';
  createdAt: string;
}
