import React, { useState } from 'react';
import { ROOMS_DATA, RESTAURANTS_DATA, SPA_SERVICES_DATA, AWARDS_DATA } from '../data';
import { Calendar, Users, Home, ArrowRight, ShieldCheck, Award, Star, Compass, Ship, Flame } from 'lucide-react';
import { Room } from '../types';

interface HomeSectionProps {
  onNavigate: (tab: string) => void;
  onSelectRoom: (room: Room) => void;
  onQuickBook: (params: { roomId: string; checkIn: string; checkOut: string; guests: number }) => void;
}

export default function HomeSection({ onNavigate, onSelectRoom, onQuickBook }: HomeSectionProps) {
  const [checkIn, setCheckIn] = useState('2026-07-15');
  const [checkOut, setCheckOut] = useState('2026-07-22');
  const [guests, setGuests] = useState(2);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS_DATA[0].id);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSearchAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickBook({
      roomId: selectedRoomId,
      checkIn,
      checkOut,
      guests
    });
  };

  const amenities = [
    { icon: <Compass className="h-6 w-6 text-gold-400" />, title: "Private Yacht Harbor", desc: "Private dynamic mooring with tender services." },
    { icon: <Award className="h-6 w-6 text-gold-400" />, title: "3 Michelin Star Dining", desc: "Gastronomic arts overseen by Chef Fontaine." },
    { icon: <Star className="h-6 w-6 text-gold-400" />, title: "24/7 Royal Butler", desc: "Unmatched anticipatory and bespoke service." },
    { icon: <Ship className="h-6 w-6 text-gold-400" />, title: "Helipad Access", desc: "Discreet helicopter arrival with direct room entry." },
    { icon: <Flame className="h-6 w-6 text-gold-400" />, title: "Thermal Cliffside Pools", desc: "Mineralized thermal pools carved into Cap-Ferrat rocks." },
    { icon: <ShieldCheck className="h-6 w-6 text-gold-400" />, title: "Secured Riviera Haven", desc: "Gated entry, secure foyer, and ultimate confidentiality." }
  ];

  const instagramImages = [
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="flex flex-col w-full" id="home-section">
      
      {/* 1. HERO SECTION WITH DEEP NAVY GRADIENTS & IMMERSIVE STYLING */}
      <section className="relative min-h-[90vh] md:min-h-screen bg-navy-900 flex flex-col justify-center items-center px-4 sm:px-8 md:px-24 overflow-hidden pt-20">
        
        {/* Background Image with elegant overlay */}
        <div className="absolute inset-0 bg-cover bg-center opacity-70 z-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1920&q=90')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/60 to-navy-950/80 z-10"></div>
        
        {/* Decorative Gold Stars */}
        <div className="absolute inset-0 opacity-15 pointer-events-none z-10" style={{ backgroundImage: "radial-gradient(#D4AF37 0.8px, transparent 0.8px)", backgroundSize: "32px 32px" }}></div>

        {/* Content Box */}
        <div className="relative z-20 text-center max-w-4xl flex flex-col items-center mt-12 md:mt-0">
          <div className="flex items-center gap-2 mb-4 bg-navy-950/60 border border-gold-400/20 px-4 py-1.5 rounded-full backdrop-blur-md">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-300 font-semibold font-mono">✦ Established 1922 • Saint-Jean-Cap-Ferrat ✦</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl text-white leading-tight mb-6">
            Experience<br />
            <span className="font-light italic text-gold-300 font-serif">Unforgettable Luxury</span>
          </h1>
          
          <p className="text-navy-100 max-w-2xl text-base md:text-lg leading-relaxed font-light tracking-wide mb-10">
            A serene coastal paradise where timeless European heritage meets the shimmering waters of the French Riviera. Curated for the world’s most discerning guests.
          </p>
        </div>

        {/* 2. THE FLOATING CONVERSION-FOCUSED BOOKING WIDGET */}
        <div className="relative z-30 w-full max-w-5xl bg-white/95 backdrop-blur-md shadow-2xl p-6 md:p-8 rounded-2xl border-t-4 border-gold-400 flex flex-col lg:flex-row gap-4 items-center -mb-20 mt-8 lg:mt-12 transition-all duration-300 hover:shadow-gold-500/5">
          <form onSubmit={handleSearchAvailability} className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
            
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-navy-400 font-bold mb-1.5 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold-500" />
                Check In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-navy-100 bg-navy-50/50 text-navy-900 text-sm font-semibold focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-navy-400 font-bold mb-1.5 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold-500" />
                Check Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-navy-100 bg-navy-50/50 text-navy-900 text-sm font-semibold focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-navy-400 font-bold mb-1.5 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-gold-500" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-navy-100 bg-navy-50/50 text-navy-900 text-sm font-semibold focus:border-gold-400 focus:outline-none"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
                <option value={6}>6 Guests (Villa Only)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-widest text-navy-400 font-bold mb-1.5 flex items-center gap-1.5">
                <Home className="h-3.5 w-3.5 text-gold-500" />
                Select Sanctuary
              </label>
              <select
                value={selectedRoomId}
                onChange={(e) => setSelectedRoomId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-navy-100 bg-navy-50/50 text-navy-900 text-sm font-semibold focus:border-gold-400 focus:outline-none"
              >
                {ROOMS_DATA.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} (from €{r.price})
                  </option>
                ))}
              </select>
            </div>

          </form>

          <button
            onClick={handleSearchAvailability}
            className="w-full lg:w-auto px-8 py-4 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-sm tracking-widest uppercase rounded-lg transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer border border-gold-400/20"
          >
            Check Availability
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </section>

      {/* 3. PROPS SECTIONS & AWARDS BADGES */}
      <section className="bg-white pt-36 pb-20 px-4 sm:px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Decades of Prestige ✦</span>
            <h2 className="font-serif text-3xl md:text-5xl text-navy-900 font-medium">Distinguished Accolades</h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {AWARDS_DATA.map((award, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center p-6 rounded-xl border border-navy-50 bg-gold-50/20 hover:bg-gold-50/50 transition-all">
                <Award className="h-8 w-8 text-gold-500 mb-3" />
                <span className="text-xl font-serif text-gold-600 font-bold leading-none">{award.year}</span>
                <p className="text-xs font-serif text-navy-900 font-semibold mt-2">{award.title}</p>
                <span className="text-[10px] text-navy-400 font-mono mt-1 uppercase">{award.organization}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. FEATURED ROOMS & SUITES SECTION */}
      <section className="bg-gold-50/40 py-24 px-4 sm:px-8 md:px-24 border-t border-b border-gold-400/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Exquisite Sanctuaries ✦</span>
              <h2 className="font-serif text-3xl md:text-5xl text-navy-900 font-medium">Rooms, Suites & Villas</h2>
              <p className="text-navy-500 mt-2 max-w-lg text-sm">Each lodging represents an aesthetic union of premium French craftsmanship and breathtaking ocean horizons.</p>
            </div>
            <button
              onClick={() => onNavigate('rooms')}
              className="mt-4 md:mt-0 text-xs font-semibold tracking-widest text-gold-600 hover:text-gold-500 uppercase flex items-center gap-1 border-b border-gold-400 pb-1 cursor-pointer"
            >
              View All Accommodations
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS_DATA.slice(0, 3).map((room) => (
              <div key={room.id} className="bg-white rounded-2xl overflow-hidden border border-navy-50 shadow-sm flex flex-col luxury-hover-card">
                
                {/* Image & Tag */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-navy-900/95 backdrop-blur-sm text-gold-300 text-[10px] uppercase tracking-widest font-mono px-3 py-1.5 rounded-full border border-gold-400/30">
                    {room.highlight}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm text-navy-950 text-xs font-mono px-3 py-1.5 rounded-md font-semibold">
                    from €{room.price} / night
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] tracking-widest uppercase font-mono text-gold-600 font-semibold">{room.type} • {room.size}m²</span>
                      <div className="flex items-center gap-1 text-gold-500 text-xs">
                        <Star className="h-3 w-3 fill-gold-500" />
                        <span className="font-semibold font-mono">{room.rating}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-xl text-navy-900 font-semibold mb-2 hover:text-gold-500 transition-colors cursor-pointer" onClick={() => onSelectRoom(room)}>
                      {room.name}
                    </h3>
                    
                    <p className="text-navy-500 text-xs leading-relaxed line-clamp-2 mb-4">
                      {room.description}
                    </p>
                  </div>

                  <div className="border-t border-navy-50 pt-4 flex items-center justify-between mt-4">
                    <span className="text-[11px] text-navy-400 font-mono">{room.view}</span>
                    <button
                      onClick={() => onSelectRoom(room)}
                      className="text-xs font-semibold tracking-wider text-navy-900 hover:text-gold-500 flex items-center gap-1 cursor-pointer"
                    >
                      Explore Suite
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. AMENITIES SHOWCASE */}
      <section className="bg-white py-24 px-4 sm:px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ World-Class Escapes ✦</span>
            <h2 className="font-serif text-3xl md:text-5xl text-navy-900 font-medium">The Signature Conveniences</h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
            <p className="text-navy-500 text-sm">Experience private amenities that guarantee high-security, supreme peace, and absolute satisfaction for our noble guests.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {amenities.map((amenity, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl border border-navy-50 bg-white hover:border-gold-400/20 hover:shadow-lg transition-all">
                <div className="h-12 w-12 rounded-xl bg-gold-50 flex items-center justify-center shrink-0">
                  {amenity.icon}
                </div>
                <div>
                  <h3 className="font-serif text-base text-navy-900 font-semibold mb-1">{amenity.title}</h3>
                  <p className="text-navy-500 text-xs leading-relaxed">{amenity.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. MICHELIN DINING PREVIEW */}
      <section className="bg-navy-900 text-white py-24 px-4 sm:px-8 md:px-24 relative overflow-hidden">
        
        {/* Decorator background */}
        <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80')" }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] tracking-[0.25em] text-gold-300 uppercase font-mono font-semibold block">✦ Gastronomic Mastery ✦</span>
            <h2 className="font-serif text-3xl md:text-5xl leading-tight text-white font-medium">L'Azur: 3 Michelin Stars</h2>
            <div className="w-12 h-[2px] bg-gold-400"></div>
            
            <p className="text-navy-200 text-sm leading-relaxed">
              Led by legendary Chef de Cuisine Jean-Luc Fontaine, L'Azur showcases local marine treasures and heirloom herbs under Riviera stars. Float above the Mediterranean on our stone terrace while enjoying Poached Blue Lobster paired with 1996 Dom Pérignon.
            </p>

            <div className="p-6 bg-navy-950/80 rounded-xl border border-gold-400/20 max-w-md">
              <span className="text-[10px] text-gold-400 font-mono tracking-widest uppercase block mb-1">Chef de Cuisine Signature Creation</span>
              <p className="font-serif text-lg text-white font-semibold mb-1">{RESTAURANTS_DATA[0].signatureDish.name}</p>
              <p className="text-navy-300 text-xs leading-relaxed mb-3">{RESTAURANTS_DATA[0].signatureDish.description}</p>
              <span className="text-xs text-gold-300 font-semibold font-mono">Experience for €145</span>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => onNavigate('dining')}
                className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-navy-950 text-xs font-bold tracking-widest uppercase rounded transition-colors cursor-pointer"
              >
                Peruse menus & Book Table
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gold-400/20">
              <img
                src={RESTAURANTS_DATA[0].image}
                alt="L'Azur restaurant interior"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-sm rounded-xl text-navy-900 text-center">
                <span className="text-[10px] font-mono tracking-widest uppercase text-gold-600 font-bold">Awards & Reviews</span>
                <p className="font-serif text-sm font-semibold mt-1">"The pinnacle of seafood artistry in Europe" — Le Guide Michelin</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 7. REVIEWS & CUSTOMER TESTIMONIALS */}
      <section className="bg-white py-24 px-4 sm:px-8 md:px-24 border-b border-navy-50">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Verified Noblesse Reviews ✦</span>
            <h2 className="font-serif text-3xl md:text-5xl text-navy-900 font-medium">Guest Experiences</h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { author: "Sir William Abernathy", rating: 5, date: "2026-06-15", comment: "An absolute masterclass in luxury. The attention to detail is remarkable—our royal butler knew my preference for Earl Grey tea before I could even ask. Villa d'Azur is an architectural marvel.", type: "Villa d'Azur Guest" },
              { author: "Princess Sophia of Monaco", rating: 5, date: "2026-05-28", comment: "L'Azur restaurant was a culinary triumph. The blue lobster poché with local verbena has redefined my expectations of fine dining. Azure Grand Hotel remains our favorite summer haven.", type: "Signature Suite Guest" },
              { author: "Elena Rostova", rating: 5, date: "2026-06-20", comment: "The Spa Serenity Ritual was the highlight of my summer. Resting in the sea-view jacuzzi with premium Champagne and listening to the breaking Mediterranean waves is pure heaven.", type: "Spa Visitor" }
            ].map((rev, i) => (
              <div key={i} className="bg-gold-50/20 p-8 rounded-2xl border border-navy-50 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-gold-500 mb-4">
                    {[...Array(rev.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-gold-500" />
                    ))}
                  </div>
                  <p className="text-navy-700 text-sm leading-relaxed italic mb-6">
                    "{rev.comment}"
                  </p>
                </div>
                <div className="border-t border-navy-100 pt-4">
                  <span className="block text-sm font-serif font-bold text-navy-900">{rev.author}</span>
                  <span className="text-[10px] text-gold-600 font-mono uppercase font-semibold">{rev.type} • {rev.date}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. INSTAGRAM-STYLE GALLERY */}
      <section className="bg-gold-50/10 py-24 px-4 sm:px-8 md:px-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Captured Moments ✦</span>
            <h2 className="font-serif text-3xl md:text-5xl text-navy-900 font-medium">@AzureGrandHotel Life</h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramImages.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden group border border-navy-50 shadow-sm">
                <img
                  src={img}
                  alt={`Azure Instagram lifestyle ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-3 text-center">
                  <span className="text-xs text-white font-serif italic">#AzureLife</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. INTERACTIVE GOOGLE MAPS SECTION (MOCKED TO BE BEAUTIFUL & STATIC) */}
      <section className="relative h-[400px] bg-navy-100 border-t border-b border-navy-50">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11524.275031123285!2d7.3315!3d43.6888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12cdc29d3c5f2421%3A0xe7916cd9c2a6fdf4!2sSaint-Jean-Cap-Ferrat!5e0!3m2!1sen!2sfr!4v1700000000000!5m2!1sen!2sfr"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(20%) contrast(110%)" }}
          allowFullScreen
          loading="lazy"
          title="Google Maps Cap-Ferrat"
        ></iframe>
        
        {/* Floating Card detailing locations */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 bg-white/95 backdrop-blur shadow-2xl p-6 rounded-2xl border border-gold-400/30 max-w-sm z-20">
          <span className="text-[9px] text-gold-600 uppercase font-mono font-bold tracking-widest block mb-1">Unrivaled Riviera Anchor</span>
          <h4 className="font-serif text-lg text-navy-900 font-bold mb-1">Saint-Jean-Cap-Ferrat Peninsula</h4>
          <p className="text-navy-500 text-xs leading-relaxed mb-3">12 Avenue Léopold II, 06230 Saint-Jean-Cap-Ferrat, Côte d'Azur, France</p>
          <div className="flex justify-between text-[11px] font-mono text-navy-400 border-t border-navy-50 pt-2.5">
            <span>Nice Airport: 20 mins</span>
            <span>Monaco Port: 15 mins</span>
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER SIGNUP */}
      <section className="bg-navy-950 text-white py-20 px-4 sm:px-8 md:px-24 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#D4AF37 0.5px, transparent 0.5px)", backgroundSize: "20px 20px" }}></div>
        
        <div className="max-w-2xl mx-auto relative z-10 space-y-6">
          <span className="text-[10px] tracking-[0.3em] text-gold-300 uppercase font-mono font-semibold block">✦ Private Circle Registry ✦</span>
          <h2 className="font-serif text-3xl md:text-5xl text-white font-medium">Join The Azure Club</h2>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto"></div>
          
          <p className="text-navy-200 text-sm max-w-lg mx-auto">
            Subscribe to receive premium private invitation keys, seasonal yacht cruise calendars, and exclusive 15% promotional booking slots.
          </p>

          {!newsletterSubscribed ? (
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mt-8">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email for private updates"
                className="flex-1 px-4 py-3 text-sm bg-navy-900 border border-gold-400/25 rounded focus:outline-none focus:border-gold-400 text-white placeholder:text-navy-400"
              />
              <button
                onClick={() => {
                  if (newsletterEmail.trim()) setNewsletterSubscribed(true);
                }}
                className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-navy-950 text-xs font-bold tracking-widest uppercase rounded cursor-pointer"
              >
                Join Registry
              </button>
            </div>
          ) : (
            <div className="p-4 bg-gold-500/10 border border-gold-400/25 rounded max-w-md mx-auto mt-8">
              <p className="text-sm text-gold-300 font-serif">You have been successfully registered into the Azure Grand Hotel Private Circle. Check your inbox for confirmation.</p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
