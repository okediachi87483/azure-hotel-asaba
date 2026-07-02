export interface Room {
  id: string;
  name: string;
  type: 'room' | 'suite' | 'villa';
  description: string;
  longDescription: string;
  price: number;
  size: number; // in sq meters
  maxGuests: number;
  bedType: string;
  view: string;
  rating: number;
  images: string[];
  amenities: string[];
  highlight: string;
}

export interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalAmount: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  promoCode?: string;
  status: 'confirmed' | 'cancelled' | 'pending';
  createdAt: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  longDescription: string;
  hours: string;
  chef: {
    name: string;
    role: string;
    bio: string;
    image: string;
  };
  signatureDish: {
    name: string;
    description: string;
    image: string;
  };
  menu: {
    category: string;
    items: {
      name: string;
      description: string;
      price: number;
      tag?: string;
    }[];
  }[];
  image: string;
}

export interface SpaService {
  id: string;
  name: string;
  category: 'massage' | 'facial' | 'body' | 'ritual';
  duration: number; // minutes
  price: number;
  description: string;
  benefits: string[];
  image: string;
}

export interface EventVenue {
  id: string;
  name: string;
  capacity: {
    banquet: number;
    cocktail: number;
    theater: number;
  };
  size: number; // sq meters
  description: string;
  features: string[];
  images: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  stayType: string;
}
