import React, { useState } from 'react';
import { SPA_SERVICES_DATA } from '../data';
import { SpaService } from '../types';
import { Clock, CheckCircle2, Calendar, User, Heart, Star, Sparkles, AlertCircle } from 'lucide-react';

export default function SpaSection() {
  const [selectedService, setSelectedService] = useState<SpaService | null>(null);
  const [bookingServiceId, setBookingServiceId] = useState<string>(SPA_SERVICES_DATA[0].id);
  const [date, setDate] = useState('2026-07-16');
  const [time, setTime] = useState('14:00');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [specialNeeds, setSpecialNeeds] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const activeBookingService = SPA_SERVICES_DATA.find(s => s.id === bookingServiceId) || SPA_SERVICES_DATA[0];

  const handleBookTherapy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) {
      alert("Please enter your name and email to proceed with scheduling.");
      return;
    }
    setSuccessMessage(`Outstanding choice. Your therapy appointment for the "${activeBookingService.name}" (${activeBookingService.duration} Minutes) has been reserved for ${date} at ${time}. Your personal spa advisor will reach out to ${guestEmail} to customize your treatment oils.`);
  };

  const wellnessPackages = [
    { title: "Riviera Royal Escape", price: 850, duration: "Full Day (6 Hours)", description: "The ultimate luxury indulgence. Includes a botanical body polish, warm marine cocoon wrap, customized hot-stone full body massage, private seaside organic lunch by Chef Fontaine, Caviar Facial, and sunset champagne bath." },
    { title: "Cap-Ferrat Couple Serenity", price: 600, duration: "3 Hours", description: "Designed for romantic pairs. Includes dual aromatherapy steam treatment, concurrent custom hot stone back massages, signature hydrating facials, and two hours in the VIP dual jacuzzi suite over the bay with fresh strawberries." }
  ];

  const spaGallery = [
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-white font-sans w-full" id="spa-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Cliffside Thermal Sanctuary ✦</span>
          <h1 className="font-serif text-3xl md:text-6xl text-navy-900 font-medium">Spa & Wellness</h1>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
          <p className="text-navy-500 text-sm">A sensory thermal pavilion suspended over the Mediterranean waves, pairing centuries-old French botanical therapy with elite molecular skin care.</p>
        </div>

        {/* Highlight Banner */}
        <div className="bg-navy-900 rounded-3xl p-8 md:p-12 text-white border border-gold-400/20 mb-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-8">
          <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80')" }}></div>
          
          <div className="relative z-10 lg:w-[60%] space-y-4">
            <span className="text-[10px] text-gold-400 font-mono tracking-widest uppercase font-bold block">Exclusive Thermal Waters</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">The Cap-Ferrat Cliffside Jacuzzi Pavilions</h2>
            <p className="text-navy-200 text-sm leading-relaxed">
              Every spa service triggers complimentary, secure, and private access to our ocean-cantilevered salt jacuzzis. Gaze upon yacht sails crossing the Cap-Ferrat bay while heated therapeutic sea water detoxifies your skin.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-gold-300 pt-2">
              <span className="flex items-center gap-1"><Sparkles className="h-4 w-4" /> 100% Organic Local Botanicals</span>
              <span className="flex items-center gap-1"><Heart className="h-4 w-4" /> Thermal Mineral Springs</span>
            </div>
          </div>

          <div className="relative z-10 lg:w-[40%] bg-white/95 text-navy-950 p-6 rounded-2xl border border-gold-400/20 w-full">
            <h3 className="font-serif text-lg font-bold text-navy-900 mb-1">Aroma Sanctuary Hours</h3>
            <p className="text-xs text-navy-500 mb-4">Treatments curated daily from 08:00 until 20:00.</p>
            <div className="space-y-2 border-t border-navy-50 pt-3">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-navy-400">Thermal Bath Access:</span>
                <span>Complimentary for hotel guests</span>
              </div>
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-navy-400">Consultation service:</span>
                <span>Direct in-suite arrival</span>
              </div>
            </div>
          </div>
        </div>

        {/* Therapy catalog and Booking grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Therapy List */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl text-navy-900 font-bold mb-6">Signature Therapies Catalog</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SPA_SERVICES_DATA.map((service) => (
                <div 
                  key={service.id} 
                  className="bg-gold-50/20 rounded-2xl p-5 border border-navy-50 hover:border-gold-400/20 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-40 rounded-xl overflow-hidden mb-4">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-mono tracking-wider font-bold bg-navy-900 text-white px-2 py-0.5 rounded uppercase">
                        {service.category}
                      </span>
                      <div className="text-right">
                        <span className="text-xs text-navy-400 block font-mono font-semibold">{service.duration} Mins</span>
                        <span className="text-sm font-mono font-bold text-navy-900">€{service.price}</span>
                      </div>
                    </div>

                    <h4 className="font-serif text-base font-bold text-navy-950 group-hover:text-gold-600 transition-colors mb-2">
                      {service.name}
                    </h4>

                    <p className="text-navy-500 text-xs leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  <div className="border-t border-navy-50 pt-3 mt-4">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="text-xs font-bold text-gold-600 hover:text-gold-500 uppercase flex items-center gap-1"
                    >
                      View therapeutic benefits
                      <Sparkles className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Therapy Booking Desk */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gold-400/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-500"></div>
              
              <div className="mb-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold">Elite Spa Scheduling Desk</span>
                <h3 className="font-serif text-2xl text-navy-900 font-bold mt-1">Book Spa Therapy</h3>
              </div>

              {successMessage ? (
                <div className="p-6 bg-gold-50 border border-gold-400/25 rounded-2xl text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-gold-100 flex items-center justify-center mx-auto text-gold-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-serif text-navy-900 leading-relaxed font-semibold">
                    {successMessage}
                  </p>
                  <button
                    onClick={() => setSuccessMessage('')}
                    className="text-xs text-gold-600 hover:text-gold-500 font-semibold uppercase underline"
                  >
                    Schedule another session
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookTherapy} className="space-y-4">
                  
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Select Therapy</label>
                    <select
                      value={bookingServiceId}
                      onChange={(e) => setBookingServiceId(e.target.value)}
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none"
                    >
                      {SPA_SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.duration} mins • €{s.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Preferred Date</label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400"
                        required
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Preferred Time</label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none"
                      >
                        <option value="09:00">09:00</option>
                        <option value="11:00">11:00</option>
                        <option value="14:00">14:00</option>
                        <option value="16:00">16:00</option>
                        <option value="18:00">18:00</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Guest Full Name</label>
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Countess Catherine"
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Guest Email Address</label>
                    <input
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="noble@domain.com"
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Therapeutic or Skin Type Requests</label>
                    <textarea
                      value={specialNeeds}
                      onChange={(e) => setSpecialNeeds(e.target.value)}
                      placeholder="Specify allergies, massage pressure preferences, hot stones preference..."
                      rows={3}
                      className="px-3 py-2 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 shadow-md cursor-pointer"
                  >
                    Secure Therapy Slot
                  </button>

                  <p className="text-[10px] text-navy-400 text-center leading-relaxed">
                    Cancellation requires 4 hours notice to maintain absolute staff synchronization.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Holistic Wellness Packages Section */}
        <div className="border-t border-navy-100 pt-20 mb-20">
          <div className="text-center mb-12">
            <span className="text-[11px] tracking-[0.2em] text-gold-600 uppercase font-mono font-bold">Comprehensive Inclusions</span>
            <h3 className="font-serif text-2xl md:text-4xl text-navy-900 font-bold mt-1">Holistic Wellness Packages</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {wellnessPackages.map((pkg, i) => (
              <div key={i} className="bg-gold-50/10 p-8 rounded-2xl border border-navy-50 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-baseline mb-3">
                    <h4 className="font-serif text-xl font-bold text-navy-950">{pkg.title}</h4>
                    <span className="font-mono text-base font-bold text-navy-900">€{pkg.price}</span>
                  </div>
                  <span className="text-[10px] text-gold-600 font-mono font-bold uppercase tracking-widest block mb-4">{pkg.duration}</span>
                  <p className="text-navy-500 text-xs leading-relaxed">{pkg.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-navy-50 flex justify-between items-center">
                  <span className="text-xs text-navy-400">All-inclusive VIP pavilion access</span>
                  <button 
                    onClick={() => {
                      setBookingServiceId(SPA_SERVICES_DATA[3].id);
                      const bookingForm = document.getElementById('spa-section');
                      bookingForm?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-navy-900 hover:text-gold-500 uppercase cursor-pointer"
                  >
                    Select Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spa Gallery Section */}
        <div className="border-t border-navy-100 pt-20">
          <div className="text-center mb-12">
            <span className="text-[11px] tracking-[0.2em] text-gold-600 uppercase font-mono font-bold">Wellness Captured</span>
            <h3 className="font-serif text-2xl text-navy-900 font-bold mt-1">The Sanctuary Gallery</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {spaGallery.map((img, i) => (
              <div key={i} className="h-48 rounded-2xl overflow-hidden border border-navy-50 group">
                <img
                  src={img}
                  alt={`Spa slice ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Details Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl border border-gold-400/25 w-full max-w-lg shadow-2xl p-6 relative">
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-1 rounded-full hover:bg-navy-50 text-navy-500"
              >
                <AlertCircle className="h-6 w-6 text-navy-400 hover:text-navy-900" />
              </button>

              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest bg-navy-900 text-white px-2.5 py-1 rounded uppercase font-bold">
                  {selectedService.category}
                </span>
                <h3 className="font-serif text-2xl font-bold text-navy-950 mt-2">
                  {selectedService.name}
                </h3>
                <p className="text-navy-500 text-xs leading-relaxed">
                  {selectedService.description}
                </p>

                <div className="border-t border-navy-50 pt-4">
                  <h4 className="text-xs font-bold text-navy-900 uppercase font-mono tracking-wider mb-2">Therapeutic Benefits:</h4>
                  <ul className="space-y-2">
                    {selectedService.benefits.map((benefit, i) => (
                      <li key={i} className="text-xs text-navy-600 flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-navy-50 pt-4 flex justify-between items-center text-sm font-semibold">
                  <span>Duration: {selectedService.duration} Mins</span>
                  <span className="text-gold-600 font-mono">Cost: €{selectedService.price}</span>
                </div>

                <button
                  onClick={() => {
                    setBookingServiceId(selectedService.id);
                    setSelectedService(null);
                  }}
                  className="w-full py-3 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 shadow-md mt-4 cursor-pointer"
                >
                  Schedule this Treatment
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
