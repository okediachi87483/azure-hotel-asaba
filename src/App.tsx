import React, { useState, useEffect } from 'react';
import HomeSection from './components/HomeSection';
import RoomsSection from './components/RoomsSection';
import DiningSection from './components/DiningSection';
import SpaSection from './components/SpaSection';
import EventsSection from './components/EventsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import AdminSection from './components/AdminSection';
import WeatherWidget from './components/WeatherWidget';
import Chatbot from './components/Chatbot';

import { ROOMS_DATA, AZURE_DETAILS } from './data';
import { Room, Booking } from './types';
import { 
  Globe, Calendar, Users, Star, X, Check, ShieldCheck, 
  Menu, Info, Gift, MapPin, Phone, Mail, Award, Lock, ArrowLeft 
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  
  // Currency System
  const [currency, setCurrency] = useState<string>('EUR');
  const [currencyRates, setCurrencyRates] = useState<{ [key: string]: number }>({
    EUR: 1.0, USD: 1.09, GBP: 0.86, CHF: 0.98, JPY: 171.45
  });
  const [currencySymbols, setCurrencySymbols] = useState<{ [key: string]: string }>({
    EUR: "€", USD: "$", GBP: "£", CHF: "CHF", JPY: "¥"
  });

  // Booking details
  const [bookingRoom, setBookingRoom] = useState<Room | null>(null);
  const [checkIn, setCheckIn] = useState<string>('2026-07-15');
  const [checkOut, setCheckOut] = useState<string>('2026-07-22');
  const [guests, setGuests] = useState<number>(2);
  const [promoCode, setPromoCode] = useState<string>('');
  
  // Guest booking details
  const [guestName, setGuestName] = useState<string>('');
  const [guestEmail, setGuestEmail] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  
  // Confirmation State
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState<boolean>(false);

  // Mobile menu toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Guest Account Dashboard State
  const [showDashboard, setShowDashboard] = useState<boolean>(false);
  const [dashboardBookings, setDashboardBookings] = useState<Booking[]>([]);
  const [dashboardLoading, setDashboardLoading] = useState<boolean>(false);

  // Fetch Currency & Rates
  useEffect(() => {
    fetch('/api/currencies')
      .then(res => res.json())
      .then(data => {
        if (data.rates) setCurrencyRates(data.rates);
        if (data.symbols) setCurrencySymbols(data.symbols);
      })
      .catch(err => console.error("Error fetching currencies:", err));
  }, []);

  const formatPrice = (euros: number) => {
    const rate = currencyRates[currency] || 1.0;
    const symbol = currencySymbols[currency] || "€";
    const converted = Math.round(euros * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  const handleQuickBook = (params: { roomId: string; checkIn: string; checkOut: string; guests: number }) => {
    const room = ROOMS_DATA.find(r => r.id === params.roomId);
    if (room) {
      setCheckIn(params.checkIn);
      setCheckOut(params.checkOut);
      setGuests(params.guests);
      setBookingRoom(room);
    }
  };

  const calculateNights = (inDate: string, outDate: string) => {
    const d1 = new Date(inDate);
    const d2 = new Date(outDate);
    const diff = Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)) || 1;
    return diff;
  };

  const handleBookNowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingRoom) return;

    setIsSubmittingBooking(true);

    const bookingPayload = {
      roomId: bookingRoom.id,
      checkIn,
      checkOut,
      guests,
      guestName,
      guestEmail,
      guestPhone,
      specialRequests,
      promoCode
    };

    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingPayload)
    })
      .then(res => res.json())
      .then(data => {
        setIsSubmittingBooking(false);
        if (data.success) {
          setConfirmedBooking(data.booking);
          // Auto fill details for dashboard
          setGuestEmail(data.booking.guestEmail);
        } else {
          alert("Could not process booking: " + (data.error || "Unknown error"));
        }
      })
      .catch(err => {
        console.error(err);
        setIsSubmittingBooking(false);
        alert("Server connection failed. Please retry.");
      });
  };

  const handleOpenDashboard = () => {
    setShowDashboard(true);
    setDashboardLoading(true);
    fetch('/api/bookings')
      .then(res => res.json())
      .then(data => {
        setDashboardBookings(data);
        setDashboardLoading(false);
      })
      .catch(err => {
        console.error(err);
        setDashboardLoading(false);
      });
  };

  const handleDashboardCancel = (id: string) => {
    fetch(`/api/bookings/${id}/cancel`, { method: 'PUT' })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          handleOpenDashboard(); // Refresh
        }
      })
      .catch(err => console.error(err));
  };

  const navigateToTab = (tab: string) => {
    setActiveTab(tab);
    setSelectedRoom(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#222222] font-sans flex flex-col justify-between selection:bg-gold-200 selection:text-gold-900" id="hotel-app-root">
      
      {/* 1. PROFESSIONAL POLISH LUXURY NAVIGATION BAR */}
      <nav className="h-20 flex items-center justify-between px-6 md:px-12 border-b border-gold-400/20 bg-white/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
        
        {/* Brand Identity Logo & Crest */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateToTab('home')}>
          <div className="w-10 h-10 border-2 border-gold-400 rotate-45 flex items-center justify-center bg-navy-900 shadow shadow-gold-400/30">
            <span className="-rotate-45 font-serif text-white font-bold tracking-widest text-sm">A</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-serif tracking-[0.2em] font-bold text-navy-900 leading-none">AZURE GRAND</span>
            <span className="text-[9px] tracking-[0.3em] text-gold-600 font-semibold uppercase mt-1">Saint-Jean-Cap-Ferrat</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-semibold tracking-[0.2em] uppercase text-navy-900">
          <button onClick={() => navigateToTab('home')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'home' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Home</button>
          <button onClick={() => navigateToTab('rooms')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'rooms' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Rooms</button>
          <button onClick={() => navigateToTab('dining')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'dining' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Dining</button>
          <button onClick={() => navigateToTab('spa')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'spa' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Spa</button>
          <button onClick={() => navigateToTab('events')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'events' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Events</button>
          <button onClick={() => navigateToTab('about')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'about' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Story</button>
          <button onClick={() => navigateToTab('contact')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'contact' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Contact</button>
          <button onClick={() => navigateToTab('admin')} className={`hover:text-gold-500 transition-colors cursor-pointer ${activeTab === 'admin' ? 'text-gold-600 border-b-2 border-gold-400 pb-0.5' : ''}`}>Control Desk</button>
        </div>

        {/* Dynamic Controls: Weather, Currency, Reservations & Guest Accounts */}
        <div className="hidden xl:flex items-center gap-4">
          
          {/* Weather badge */}
          <WeatherWidget />

          {/* Currency Switcher */}
          <div className="flex items-center gap-1.5 bg-navy-50 px-2.5 py-1.5 rounded-full border border-navy-100">
            <Globe className="h-3.5 w-3.5 text-gold-600" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent text-[10px] font-mono font-bold text-navy-900 focus:outline-none uppercase"
            >
              {Object.keys(currencyRates).map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleOpenDashboard}
            className="text-[10px] font-mono font-bold tracking-widest text-navy-400 hover:text-gold-600 uppercase transition-colors"
          >
            My Bookings
          </button>

          <button 
            onClick={() => navigateToTab('rooms')}
            className="px-6 py-2.5 bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950 text-[10px] font-bold tracking-[0.15em] uppercase transition-all rounded"
          >
            Reserve Now
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex xl:hidden items-center gap-2">
          
          <div className="flex items-center gap-1.5 bg-navy-50 px-2 py-1 rounded-full border border-navy-100 text-[10px]">
            <Globe className="h-3 w-3 text-gold-600" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent text-[9px] font-mono font-bold text-navy-900 focus:outline-none uppercase"
            >
              {Object.keys(currencyRates).map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-navy-900 hover:text-gold-500 transition-colors"
            aria-label="Toggle mobile menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

      </nav>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-navy-950/95 backdrop-blur-md z-40 pt-24 px-6 flex flex-col justify-between pb-8">
          <div className="space-y-6 flex flex-col text-left text-lg font-serif tracking-widest uppercase text-gold-100">
            <button onClick={() => navigateToTab('home')} className="hover:text-white text-left">Home</button>
            <button onClick={() => navigateToTab('rooms')} className="hover:text-white text-left">Rooms & Suites</button>
            <button onClick={() => navigateToTab('dining')} className="hover:text-white text-left">Michelin Dining</button>
            <button onClick={() => navigateToTab('spa')} className="hover:text-white text-left">Spa & Wellness</button>
            <button onClick={() => navigateToTab('events')} className="hover:text-white text-left">Events & Weddings</button>
            <button onClick={() => navigateToTab('about')} className="hover:text-white text-left">Story & Awards</button>
            <button onClick={() => navigateToTab('contact')} className="hover:text-white text-left">Contact Us</button>
            <button onClick={() => navigateToTab('admin')} className="hover:text-white text-left text-sm text-gold-400">Estate Operations</button>
            
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenDashboard();
              }}
              className="text-left text-xs uppercase font-mono text-navy-300 hover:text-white"
            >
              Manage My Booking History
            </button>
          </div>

          <div className="space-y-4 text-center border-t border-gold-400/20 pt-6">
            <div className="flex justify-center">
              <WeatherWidget />
            </div>
            <button 
              onClick={() => navigateToTab('rooms')}
              className="w-full py-3 bg-gold-500 text-navy-950 text-xs font-bold tracking-[0.15em] uppercase rounded"
            >
              Book Your Sanctuary
            </button>
          </div>
        </div>
      )}

      {/* 2. DYNAMIC MAIN BODY ROUTER */}
      <main className="flex-1 mt-20">
        {activeTab === 'home' && (
          <HomeSection 
            onNavigate={navigateToTab} 
            onSelectRoom={setSelectedRoom}
            onQuickBook={handleQuickBook}
          />
        )}
        {activeTab === 'rooms' && (
          <RoomsSection 
            onSelectRoom={setSelectedRoom}
            onBookNow={(room) => setBookingRoom(room)}
          />
        )}
        {activeTab === 'dining' && <DiningSection />}
        {activeTab === 'spa' && <SpaSection />}
        {activeTab === 'events' && <EventsSection />}
        {activeTab === 'about' && <AboutSection />}
        {activeTab === 'contact' && <ContactSection />}
        {activeTab === 'admin' && <AdminSection />}
      </main>

      {/* 3. DETAILED ROOM MODAL WITH PRESTIGE GALLERY & SPECS */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border border-gold-400/25 w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl p-6 md:p-8 flex flex-col justify-between">
            
            <div className="flex justify-between items-start border-b border-navy-50 pb-4 mb-6">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold block">Sanctuary Details</span>
                <h3 className="font-serif text-3xl text-navy-900 font-bold leading-none mt-1">{selectedRoom.name}</h3>
              </div>
              <button
                onClick={() => setSelectedRoom(null)}
                className="p-1.5 rounded-full hover:bg-navy-50 text-navy-500 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Content row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-6">
              
              {/* Media slider preview */}
              <div className="lg:col-span-6 space-y-4">
                <div className="h-72 rounded-2xl overflow-hidden bg-navy-900">
                  <img src={selectedRoom.images[0]} alt={selectedRoom.name} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {selectedRoom.images.slice(1).map((img, idx) => (
                    <div key={idx} className="h-20 rounded-lg overflow-hidden border border-navy-100">
                      <img src={img} alt={`Slide ${idx}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Specifications and Description */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-navy-400 font-bold mb-2">Architectural Description</h4>
                  <p className="text-navy-600 text-xs leading-relaxed">
                    {selectedRoom.longDescription}
                  </p>
                </div>

                {/* Specs Strip */}
                <div className="grid grid-cols-3 gap-3 text-center bg-gold-50/30 p-4 rounded-2xl border border-gold-400/10">
                  <div>
                    <span className="text-[10px] text-navy-400 uppercase font-mono block">Space</span>
                    <span className="text-sm font-semibold text-navy-950">{selectedRoom.size} m²</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-navy-400 uppercase font-mono block">Max Occupancy</span>
                    <span className="text-sm font-semibold text-navy-950">{selectedRoom.maxGuests} Guests</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-navy-400 uppercase font-mono block">Rating</span>
                    <div className="flex justify-center items-center gap-0.5 text-xs font-semibold text-navy-950">
                      <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                      <span>{selectedRoom.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Amenities checklist */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-widest text-navy-700 font-bold mb-3 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-gold-600" />
                    Prestige Inclusions & In-suite Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedRoom.amenities.map((am, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-navy-600">
                        <Check className="h-3.5 w-3.5 text-gold-500" />
                        <span>{am}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Row */}
            <div className="border-t border-navy-50 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <span className="text-[10px] text-navy-400 uppercase font-mono block">Nightly Prestige rate</span>
                <span className="text-2xl font-mono text-navy-950 font-bold">{formatPrice(selectedRoom.price)}</span>
              </div>
              
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="w-full sm:w-auto px-6 py-3 border border-navy-100 text-navy-600 hover:text-navy-900 text-xs font-bold uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
                >
                  Return to List
                </button>
                <button
                  onClick={() => {
                    setSelectedRoom(null);
                    setBookingRoom(selectedRoom);
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 shadow-md cursor-pointer"
                >
                  Reserve Suite
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. BOOKING FLOW MODAL & CONFIRMATION PANEL */}
      {bookingRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border border-gold-400/25 w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl p-6 md:p-8 flex flex-col justify-between relative">
            
            <button
              onClick={() => {
                setBookingRoom(null);
                setConfirmedBooking(null);
                setPromoCode('');
              }}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-navy-50 text-navy-500 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            {confirmedBooking ? (
              /* Success Booking summary */
              <div className="p-4 text-center space-y-6">
                <div className="h-16 w-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto text-gold-600 shadow shadow-gold-500/20">
                  <Check className="h-8 w-8 text-gold-600" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-600 font-bold">Stay Confirmed • {confirmedBooking.id}</span>
                  <h3 className="font-serif text-3xl font-bold text-navy-900">Your Riviera Sanctuary Awaits</h3>
                  <p className="text-navy-500 text-xs max-w-lg mx-auto leading-relaxed">
                    Madame/Monsieur {confirmedBooking.guestName}, we are honored to register your stay. Your dedicated royal butler has been assigned and is verifying your preferred tea and pillow selections.
                  </p>
                </div>

                {/* Book summary panel */}
                <div className="bg-gold-50/40 border border-gold-400/20 p-5 rounded-2xl text-left text-xs text-navy-800 space-y-3 font-semibold">
                  <div className="flex justify-between">
                    <span className="text-navy-400 uppercase font-mono text-[9px]">Accommodation:</span>
                    <span>{confirmedBooking.roomName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400 uppercase font-mono text-[9px]">Check-In Date:</span>
                    <span>{confirmedBooking.checkIn} (15:00 onwards)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400 uppercase font-mono text-[9px]">Check-Out Date:</span>
                    <span>{confirmedBooking.checkOut} (until 12:00 noon)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-400 uppercase font-mono text-[9px]">Guests registered:</span>
                    <span>{confirmedBooking.guests} Adults</span>
                  </div>
                  {confirmedBooking.specialRequests && (
                    <div className="border-t border-navy-50 pt-2.5 mt-2.5 text-navy-500 font-normal leading-relaxed text-[11px]">
                      <strong>In-suite Requests:</strong> "{confirmedBooking.specialRequests}"
                    </div>
                  )}
                  <div className="flex justify-between border-t border-navy-50/60 pt-3 text-sm font-bold text-navy-950">
                    <span>Amount Formulated:</span>
                    <span className="font-mono text-gold-700">{formatPrice(confirmedBooking.totalAmount)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-center gap-1 text-[10px] text-navy-400 font-mono">
                    <ShieldCheck className="h-4 w-4 text-gold-600" />
                    <span>Secure transmission sent to {confirmedBooking.guestEmail}</span>
                  </div>

                  <button
                    onClick={() => {
                      setBookingRoom(null);
                      setConfirmedBooking(null);
                      setPromoCode('');
                    }}
                    className="w-full py-3 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 shadow-md cursor-pointer"
                  >
                    Enter Cap-Ferrat Bays
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleBookNowSubmit} className="space-y-5">
                
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gold-600 font-bold block">Secure Check-Out Channel</span>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mt-0.5">Secure Your Sanctuary</h3>
                  <p className="text-xs text-navy-400 mt-1">Reserve your stay at the Azure Grand Hotel. Standard cancellation up to 7 days prior to stay.</p>
                </div>

                {/* Mini Room card */}
                <div className="flex gap-4 p-3 bg-navy-50 rounded-2xl border border-navy-100/30 items-center">
                  <div className="h-16 w-16 rounded-xl overflow-hidden shrink-0">
                    <img src={bookingRoom.images[0]} alt={bookingRoom.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-serif font-bold text-navy-950 leading-tight">{bookingRoom.name}</h4>
                    <span className="text-[10px] font-mono text-gold-600 font-bold">{bookingRoom.view} • €{bookingRoom.price}/night</span>
                  </div>
                </div>

                {/* Calendar selectors */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Check In</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400"
                      required
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Check Out</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400"
                      required
                    />
                  </div>
                </div>

                {/* Guests and promo */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Guests registered</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests</option>
                      {bookingRoom.type === 'villa' && <option value={6}>6 Guests (Villa Room Limit)</option>}
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Promo Code</label>
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="e.g. AZURE2026, WELCOME10"
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none uppercase"
                    />
                  </div>
                </div>

                {/* Guest Personal Data */}
                <div className="space-y-4 pt-4 border-t border-navy-50">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-navy-500 font-bold block">Guest Coordinates</span>
                  
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Guest Full Name</label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Sir Winston Davies"
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Email Coordinates</label>
                      <input
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="guest@domain.com"
                        className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                        required
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Contact Phone Number</label>
                      <input
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+33 6 12 34 56 78"
                        className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Special Suite Inclusions & Request Narrative</label>
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Mention yacht landing schedules, dietary requests, pillow types, champagne arrival chilling, etc."
                      rows={3}
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                    />
                  </div>
                </div>

                {/* Submitting Buttons */}
                <div className="border-t border-navy-50 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-navy-400 uppercase font-mono block">Estimated Total Cost</span>
                    <span className="text-xl font-mono text-navy-950 font-bold">
                      {formatPrice(bookingRoom.price * calculateNights(checkIn, checkOut))}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingBooking}
                    className="px-6 py-3.5 bg-navy-900 hover:bg-gold-500 disabled:bg-navy-800 text-white hover:text-navy-950 text-xs font-bold tracking-widest uppercase rounded-lg transition-all border border-gold-400/20 shadow-md cursor-pointer flex items-center gap-2"
                  >
                    {isSubmittingBooking ? "Securing stay..." : "Confirm Secure Booking"}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

      {/* 5. GUEST ACCOUNT DASHBOARD OVERLAY */}
      {showDashboard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl border border-gold-400/25 w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl p-6 md:p-8 flex flex-col justify-between">
            
            <div className="flex justify-between items-start border-b border-navy-50 pb-4 mb-6">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold block">User Account Dashboard</span>
                <h3 className="font-serif text-2xl text-navy-900 font-bold mt-1">My Booking History</h3>
              </div>
              <button
                onClick={() => setShowDashboard(false)}
                className="p-1.5 rounded-full hover:bg-navy-50 text-navy-500 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {dashboardLoading ? (
              <div className="py-12 text-center text-xs text-navy-400 font-mono animate-pulse">
                Accessing secure guest vault...
              </div>
            ) : (
              <div className="space-y-4 flex-1">
                {dashboardBookings.length === 0 ? (
                  <div className="py-12 text-center text-xs text-navy-400 font-mono">
                    No historic bookings detected. Secure a suite to begin your journey.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {dashboardBookings.map((b) => (
                      <div key={b.id} className="p-4 rounded-2xl border border-navy-50 bg-gold-50/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <span className="text-[10px] text-gold-600 font-mono font-bold block uppercase">{b.id} • {b.roomName}</span>
                          <span className="font-serif text-base font-bold text-navy-950 mt-1 block">{b.guestName}</span>
                          <span className="text-xs text-navy-500 font-medium font-mono mt-1 block">
                            {b.checkIn} to {b.checkOut} • {b.guests} Guests
                          </span>
                        </div>

                        <div className="flex flex-col sm:items-end gap-2 shrink-0">
                          <span className="text-sm font-mono font-bold text-navy-950 block">€{b.totalAmount}</span>
                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded-full ${
                              b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                            }`}>
                              {b.status}
                            </span>
                            {b.status === 'confirmed' && (
                              <button
                                onClick={() => handleDashboardCancel(b.id)}
                                className="text-[10px] text-red-600 hover:underline font-semibold uppercase tracking-wider cursor-pointer"
                              >
                                Cancel Stay
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="border-t border-navy-50 pt-4 mt-6 text-center">
              <span className="text-[10px] text-navy-400 font-mono uppercase">Discreet Secure Session</span>
            </div>

          </div>
        </div>
      )}

      {/* 6. IMMERSIVE COMPREHENSIVE FOOTER */}
      <footer className="bg-navy-900 text-white/80 py-16 px-6 md:px-12 border-t border-gold-400/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 border border-gold-400 rotate-45 flex items-center justify-center">
                <span className="-rotate-45 font-serif text-white font-bold text-xs">A</span>
              </div>
              <span className="font-serif text-base tracking-[0.2em] font-bold text-white leading-none">AZURE GRAND</span>
            </div>
            <p className="text-xs text-navy-200 leading-relaxed max-w-xs font-light">
              An elite centennial maritime sanctuary, overlooking Cap-Ferrat bays on the sparkling French Riviera.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-gold-400 tracking-wider uppercase mb-4">The Estate</h4>
            <div className="flex flex-col gap-2.5 text-xs text-navy-100 font-medium">
              <button onClick={() => navigateToTab('rooms')} className="hover:text-white text-left cursor-pointer">Sanctuary Suites</button>
              <button onClick={() => navigateToTab('dining')} className="hover:text-white text-left cursor-pointer">Michelin Haute Dining</button>
              <button onClick={() => navigateToTab('spa')} className="hover:text-white text-left cursor-pointer">Thermal Wellness Spa</button>
              <button onClick={() => navigateToTab('events')} className="hover:text-white text-left cursor-pointer">Galas & Weddings</button>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold text-gold-400 tracking-wider uppercase mb-4">Inquiries Desk</h4>
            <div className="flex flex-col gap-2.5 text-xs text-navy-100 font-medium">
              <button onClick={() => navigateToTab('about')} className="hover:text-white text-left cursor-pointer">Centenary Heritage</button>
              <button onClick={() => navigateToTab('contact')} className="hover:text-white text-left cursor-pointer">Transmit message</button>
              <button onClick={() => navigateToTab('admin')} className="hover:text-white text-left cursor-pointer">Estate Operations</button>
              <button onClick={handleOpenDashboard} className="hover:text-white text-left cursor-pointer">Guest Dashboard</button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif text-sm font-semibold text-gold-400 tracking-wider uppercase mb-4">Cap-Ferrat Anchor</h4>
            <p className="text-xs text-navy-200 leading-relaxed">
              12 Avenue Léopold II, 06230 Saint-Jean-Cap-Ferrat, Côte d'Azur, France
            </p>
            <div className="pt-2 text-[11px] font-mono text-gold-300 space-y-1">
              <p>Email: concierge@azuregrandhotel.com</p>
              <p>Phone: +33 4 93 76 50 00</p>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer Sub-bar */}
        <div className="max-w-7xl mx-auto border-t border-gold-400/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] text-navy-300 uppercase tracking-[0.2em] gap-4">
          <span>&copy; 2026 Azure Grand Hotel Group • All Rights Reserved</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Confidentiality</a>
            <a href="#" className="hover:text-white">Terms of Registry</a>
            <a href="#" className="hover:text-white">Cap-Ferrat Map</a>
          </div>
        </div>
      </footer>

      {/* 7. FLOATING AI CONCIERGE CHATBOT DIALOG */}
      <Chatbot />

    </div>
  );
}
