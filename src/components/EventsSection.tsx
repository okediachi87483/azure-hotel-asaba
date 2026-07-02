import React, { useState } from 'react';
import { VENUES_DATA } from '../data';
import { Calendar, Users, FileText, CheckCircle2, MapPin, Award, Check } from 'lucide-react';

export default function EventsSection() {
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [venueId, setVenueId] = useState(VENUES_DATA[0].id);
  const [eventType, setEventType] = useState('wedding');
  const [guests, setGuests] = useState(150);
  const [date, setDate] = useState('2026-09-12');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const activeVenue = VENUES_DATA.find(v => v.id === venueId) || VENUES_DATA[0];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please enter a name and email to proceed.");
      return;
    }
    setInquirySubmitted(true);
  };

  const weddingPackages = [
    { title: "The Imperial Azure Gala", price: 25000, description: "Absolute exclusivity of the Belle Époque Ballroom. Complete culinary design by 3-Michelin-starred Chef Jean-Luc Fontaine, vintage champagne tower, custom floral architecture, dedicated event director, and complimentary bridal suite stay in the Royal Villa." },
    { title: "Cliffside Horizon Ceremony", price: 15000, description: "Private sunset ceremony at the cantilevered Cliffside Pavilion. Includes crystal seating, customized string quartet, coastal botanical cocktails, and premium caviar tastings for up to 100 distinguished attendees." }
  ];

  const eventPhotos = [
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-[#F8F6F0] font-sans w-full" id="events-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Unrivaled Riviera Gala ✦</span>
          <h1 className="font-serif text-3xl md:text-6xl text-navy-900 font-medium">Events & Weddings</h1>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
          <p className="text-navy-500 text-sm">Orchestrate historic weddings, high-end summits, and majestic sunset galas suspended over the shimmering blue waters of Cap-Ferrat.</p>
        </div>

        {/* Venues Showcase */}
        <div className="space-y-16 mb-24">
          {VENUES_DATA.map((venue) => (
            <div 
              key={venue.id} 
              className="bg-white rounded-3xl overflow-hidden border border-navy-100 shadow-sm flex flex-col lg:flex-row h-auto lg:h-[460px]"
            >
              {/* Images Grid */}
              <div className="w-full lg:w-[45%] h-72 lg:h-full relative bg-navy-900">
                <img
                  src={venue.images[0]}
                  alt={venue.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-gold-400 font-bold block">Capacity Details</span>
                  <div className="flex gap-4 text-xs font-mono mt-1">
                    <span>Banquet: {venue.capacity.banquet} guests</span>
                    <span>•</span>
                    <span>Cocktail: {venue.capacity.cocktail} guests</span>
                  </div>
                </div>
              </div>

              {/* Text Information Column */}
              <div className="p-8 md:p-12 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold block mb-1">
                    {venue.size} sq meters • Exclusive Hall
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-navy-950 font-bold leading-tight mb-4">
                    {venue.name}
                  </h3>
                  <p className="text-navy-500 text-xs leading-relaxed mb-6">
                    {venue.description}
                  </p>

                  <div className="space-y-2 border-t border-navy-50 pt-6">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-navy-400 font-bold block mb-2">Venue Inclusions:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {venue.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-navy-800">
                          <Check className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-navy-50 pt-4 flex justify-between items-center">
                  <span className="text-xs text-navy-400">Complete privacy and custom floorplans</span>
                  <button
                    onClick={() => {
                      setVenueId(venue.id);
                      const contactForm = document.getElementById('inquiry-form-card');
                      contactForm?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 cursor-pointer"
                  >
                    Select Venue & Inquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Wedding Packages Section */}
        <div className="border-t border-navy-100 pt-20 mb-24">
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Wedding Architecture ✦</span>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-900 font-medium">Bespoke Wedding Packages</h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {weddingPackages.map((pkg, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-navy-50 shadow-sm flex flex-col justify-between luxury-hover-card">
                <div>
                  <div className="flex justify-between items-baseline mb-3">
                    <h4 className="font-serif text-xl font-bold text-navy-950">{pkg.title}</h4>
                    <span className="font-mono text-xs text-gold-600 font-bold uppercase tracking-widest">Pricing starts at €{pkg.price}</span>
                  </div>
                  <div className="w-12 h-[1px] bg-gold-400/45 mb-4"></div>
                  <p className="text-navy-500 text-xs leading-relaxed mb-6">{pkg.description}</p>
                </div>
                <div className="border-t border-navy-50 pt-4 mt-4 flex justify-between items-center text-xs text-navy-400">
                  <span>Includes all Michelin culinary planning</span>
                  <button 
                    onClick={() => {
                      setEventType('wedding');
                      const contactForm = document.getElementById('inquiry-form-card');
                      contactForm?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-navy-900 hover:text-gold-500 uppercase cursor-pointer"
                  >
                    Choose Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Inquiry Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="inquiry-form-card">
          
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
            <span className="text-[10px] text-gold-600 uppercase font-mono font-bold tracking-widest block">Event Planners Desk</span>
            <h3 className="font-serif text-3xl md:text-5xl text-navy-950 font-bold leading-tight">Orchestrate Your Perfect Occasion</h3>
            <p className="text-navy-600 text-sm leading-relaxed">
              Our award-winning event planners, sommelier coordinators, and security leads work in perfect synergy to verify every detail of your VIP assembly or private wedding.
            </p>

            <div className="space-y-4 pt-4 border-t border-navy-100">
              <div className="flex gap-4">
                <div className="h-10 w-10 bg-gold-50 border border-gold-400/25 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-navy-900">Cap-Ferrat Landing Drives</h4>
                  <p className="text-xs text-navy-500">Provide direct private parking, coastal yacht tender mooring, and dynamic limousine gates.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="h-10 w-10 bg-gold-50 border border-gold-400/25 rounded-xl flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-navy-900">Custom Michelin Gastronomy</h4>
                  <p className="text-xs text-navy-500">Curate multi-course custom menus from sturgeon caviar to wild lavender elixirs.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gold-400/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-500"></div>

              {inquirySubmitted ? (
                <div className="p-6 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-gold-100 flex items-center justify-center mx-auto text-gold-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-navy-900">Inquiry Received</h4>
                  <p className="text-sm font-serif text-navy-900 leading-relaxed font-semibold">
                    Madame/Monsieur, your custom event inquiry has been filed. Our Director of Galas will review your requested parameters and contact you at {email} within 4 hours.
                  </p>
                  <button
                    onClick={() => setInquirySubmitted(false)}
                    className="text-xs font-semibold uppercase underline text-gold-600 hover:text-gold-500 block mx-auto pt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Select Venue</label>
                      <select
                        value={venueId}
                        onChange={(e) => setVenueId(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                      >
                        {VENUES_DATA.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Event Type</label>
                      <select
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                      >
                        <option value="wedding">Royal Wedding</option>
                        <option value="banquet">Bespoke Gala Dinner</option>
                        <option value="summit">VIP Summit or Board Meet</option>
                        <option value="party">Yacht Mooring Reception</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Attendees Count</label>
                      <input
                        type="number"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        min={10}
                        max={500}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Occasion Date</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Contact Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Lord Abernathy / Event planner name"
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Contact Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="noble@domain.com"
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Aesthetic Requirements or Floorplans</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify caviar setups, security requests, VIP suite requirements, helipad synchronization..."
                      rows={3}
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 shadow-md cursor-pointer"
                  >
                    Submit Director Inquiry
                  </button>

                  <p className="text-[10px] text-navy-400 text-center leading-relaxed">
                    By submitting, you agree to secure concierge scheduling. Complete discretion is strictly enforced.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Photo Gallery Section */}
        <div className="border-t border-navy-100 pt-20 mt-20">
          <div className="text-center mb-12">
            <span className="text-[11px] tracking-[0.2em] text-gold-600 uppercase font-mono font-bold">Aesthetic Archival</span>
            <h3 className="font-serif text-2xl text-navy-900 font-bold mt-1">Galas & Ceremonies Captured</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {eventPhotos.map((img, i) => (
              <div key={i} className="h-48 rounded-2xl overflow-hidden border border-navy-50 group">
                <img
                  src={img}
                  alt={`Gala capture ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
