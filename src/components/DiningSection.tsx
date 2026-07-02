import React, { useState } from 'react';
import { RESTAURANTS_DATA } from '../data';
import { Star, Clock, Utensils, Calendar, Users, Check, Award, BookOpen, UserCheck } from 'lucide-react';

export default function DiningSection() {
  const [selectedRestId, setSelectedRestId] = useState(RESTAURANTS_DATA[0].id);
  const [selectedCategory, setSelectedCategory] = useState(RESTAURANTS_DATA[0].menu[0].category);

  // Reservation State
  const [date, setDate] = useState('2026-07-15');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [specialNote, setSpecialNote] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const activeRestaurant = RESTAURANTS_DATA.find(r => r.id === selectedRestId) || RESTAURANTS_DATA[0];

  const handleRestChange = (id: string) => {
    setSelectedRestId(id);
    const rest = RESTAURANTS_DATA.find(r => r.id === id) || RESTAURANTS_DATA[0];
    setSelectedCategory(rest.menu[0].category);
    setSuccessMsg('');
  };

  const handleReserveTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please provide a name and email for your table log.");
      return;
    }
    setSuccessMsg(`Your table reservation for ${guests} guests at ${activeRestaurant.name} has been successfully registered for ${date} at ${time}. A confirmation summary is sent to ${email}.`);
  };

  const foodGallery = [
    "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-[#F8F6F0] font-sans w-full" id="dining-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Gastronomic Masterworks ✦</span>
          <h1 className="font-serif text-3xl md:text-6xl text-navy-900 font-medium font-serif">Gastronomy & Lounges</h1>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
          <p className="text-navy-500 text-sm">Under the guidance of 3-Michelin-starred Jean-Luc Fontaine, Azure Grand Hotel serves elite French-Riviera masterpieces crafted under coastal starlight.</p>
        </div>

        {/* Tab switch between L'Azur and Marina Terrace */}
        <div className="flex justify-center border-b border-navy-100 mb-16 max-w-md mx-auto">
          {RESTAURANTS_DATA.map((rest) => (
            <button
              key={rest.id}
              onClick={() => handleRestChange(rest.id)}
              className={`flex-1 py-4 text-xs font-serif font-bold tracking-widest uppercase border-b-2 transition-all cursor-pointer ${
                selectedRestId === rest.id 
                  ? 'border-gold-500 text-navy-900' 
                  : 'border-transparent text-navy-400 hover:text-navy-900'
              }`}
            >
              {rest.name.split(' (')[0]}
            </button>
          ))}
        </div>

        {/* Restaurant Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xs bg-gold-500/10 text-gold-700 px-3 py-1.5 rounded-full font-bold font-mono border border-gold-400/25">
                  {activeRestaurant.cuisine}
                </span>
                <span className="text-xs text-navy-400 font-mono flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {activeRestaurant.hours}
                </span>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl text-navy-900 font-bold leading-tight">
                {activeRestaurant.name}
              </h2>

              <p className="text-navy-600 text-sm leading-relaxed">
                {activeRestaurant.longDescription}
              </p>
            </div>

            {/* Menu Display Module */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-navy-100 shadow-sm">
              <div className="flex items-center gap-2 border-b border-navy-50 pb-4 mb-6">
                <BookOpen className="h-5 w-5 text-gold-500" />
                <h3 className="font-serif text-xl font-bold text-navy-900">Curated Menus</h3>
              </div>

              {/* Sub-tabs for categories */}
              <div className="flex gap-2 border-b border-navy-50 pb-3 mb-6 overflow-x-auto">
                {activeRestaurant.menu.map((cat) => (
                  <button
                    key={cat.category}
                    onClick={() => setSelectedCategory(cat.category)}
                    className={`px-4 py-1.5 text-xs font-mono font-bold uppercase rounded-md whitespace-nowrap cursor-pointer transition-all ${
                      selectedCategory === cat.category 
                        ? 'bg-gold-100 text-gold-900 border border-gold-400/20' 
                        : 'text-navy-400 hover:text-navy-900'
                    }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              {/* Category Items List */}
              <div className="space-y-6">
                {activeRestaurant.menu.find(c => c.category === selectedCategory)?.items.map((item, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-baseline gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-base text-navy-950 font-bold group-hover:text-gold-500 transition-colors">
                          {item.name}
                        </span>
                        {item.tag && (
                          <span className="text-[8px] uppercase tracking-widest font-mono font-bold bg-gold-500 text-white px-2 py-0.5 rounded">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-sm font-bold text-navy-900">
                        €{item.price}
                      </span>
                    </div>
                    <p className="text-navy-500 text-xs leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chef introduction card */}
            <div className="bg-navy-900 rounded-3xl p-6 md:p-8 border border-gold-400/20 text-white flex flex-col md:flex-row gap-6 items-center">
              <div className="h-28 w-28 rounded-full overflow-hidden shrink-0 border-2 border-gold-400">
                <img
                  src={activeRestaurant.chef.image}
                  alt={activeRestaurant.chef.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2 text-center md:text-left">
                <span className="text-[10px] text-gold-400 font-mono tracking-widest uppercase font-bold block">
                  {activeRestaurant.chef.role}
                </span>
                <h4 className="font-serif text-xl font-bold text-white">
                  Chef {activeRestaurant.chef.name}
                </h4>
                <p className="text-navy-200 text-xs leading-relaxed">
                  {activeRestaurant.chef.bio}
                </p>
              </div>
            </div>

          </div>

          {/* Table Reservation & Signature dish Columns */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Table Reservation Box */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gold-400/25 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-500"></div>
              
              <div className="mb-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold">Secure Table Placement</span>
                <h3 className="font-serif text-2xl text-navy-900 font-bold mt-1">Reserve a Pavilion</h3>
              </div>

              {successMsg ? (
                <div className="p-5 bg-gold-50 border border-gold-400/20 rounded-2xl text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-gold-100 flex items-center justify-center mx-auto text-gold-600">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-serif text-navy-900 font-medium leading-relaxed">
                    {successMsg}
                  </p>
                  <button
                    onClick={() => setSuccessMsg('')}
                    className="text-xs font-semibold tracking-wider text-gold-600 hover:text-gold-500 uppercase mt-2 block mx-auto underline"
                  >
                    Modify reservation request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReserveTable} className="space-y-4">
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Date</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400"
                        required
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Time</label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                      >
                        <option value="19:00">19:00</option>
                        <option value="19:30">19:30</option>
                        <option value="20:00">20:00</option>
                        <option value="20:30">20:30</option>
                        <option value="21:00">21:00</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Guests</label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                      >
                        <option value={1}>1 Person</option>
                        <option value={2}>2 Persons</option>
                        <option value={3}>3 Persons</option>
                        <option value={4}>4 Persons</option>
                        <option value={6}>6 Persons (Chef Table)</option>
                      </select>
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Occasion</label>
                      <select className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none">
                        <option value="dinner">Romantic Dinner</option>
                        <option value="anniversary">Anniversary</option>
                        <option value="yacht">Yacht Excursion After-Party</option>
                        <option value="business">Elite Board Assembly</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Your Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sir / Lady / Your Name"
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Your Email Address</label>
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
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Dietary Preferences or Special Requests</label>
                    <textarea
                      value={specialNote}
                      onChange={(e) => setSpecialNote(e.target.value)}
                      placeholder="e.g. Lobster allergies, prefer waterfront table, sunset view..."
                      rows={3}
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 shadow-md cursor-pointer"
                  >
                    Confirm Table Request
                  </button>

                  <p className="text-[10px] text-navy-400 text-center leading-relaxed">
                    Note: Reservations are held for 15 minutes. Jacket required for L'Azur dinner service.
                  </p>
                </form>
              )}
            </div>

            {/* Chef Signature Creation Display */}
            <div className="bg-white rounded-3xl overflow-hidden border border-navy-100 shadow-sm">
              <div className="h-56 relative bg-navy-900">
                <img
                  src={activeRestaurant.signatureDish.image}
                  alt={activeRestaurant.signatureDish.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-gold-500 text-white text-[9px] uppercase tracking-widest font-mono font-bold px-3 py-1.5 rounded-full shadow">
                  Signature Dish
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-serif text-lg text-navy-950 font-bold mb-1">{activeRestaurant.signatureDish.name}</h4>
                <p className="text-navy-500 text-xs leading-relaxed">{activeRestaurant.signatureDish.description}</p>
              </div>
            </div>

          </div>

        </div>

        {/* Food Gallery Section */}
        <div className="border-t border-navy-100 pt-20">
          <div className="text-center mb-12">
            <span className="text-[11px] tracking-[0.2em] text-gold-600 uppercase font-mono font-bold">The Sensory Board</span>
            <h3 className="font-serif text-2xl text-navy-900 font-bold mt-1">Culinary Captured Moments</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {foodGallery.map((img, i) => (
              <div key={i} className="h-48 rounded-2xl overflow-hidden border border-navy-50 group">
                <img
                  src={img}
                  alt={`Culinary snapshot ${i}`}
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
