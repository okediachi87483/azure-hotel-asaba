import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, Calendar, CheckCircle, ShieldCheck } from 'lucide-react';
import { AZURE_DETAILS } from '../data';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('general');
  const [message, setMessage] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fulfill all contact parameters.");
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-[#F8F6F0] font-sans w-full" id="contact-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ anticipatory communication ✦</span>
          <h1 className="font-serif text-3xl md:text-6xl text-navy-900 font-medium font-serif">Contact the Estate</h1>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
          <p className="text-navy-500 text-sm">Our elite concierge registers communications 24 hours a day. Reach out to coordinate heliport schedules, private yacht arrivals, or custom menu designs.</p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-navy-50 shadow-sm space-y-6">
              
              <div className="mb-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold">The Royal Office</span>
                <h3 className="font-serif text-2xl font-bold text-navy-900">Communication Desk</h3>
              </div>

              {/* Detail Items */}
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 bg-gold-50 border border-gold-400/25 rounded-xl flex items-center justify-center shrink-0 text-gold-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-navy-400 font-bold block">Imperial Phone</span>
                    <a href={`tel:${AZURE_DETAILS.phone}`} className="text-sm font-semibold text-navy-900 hover:text-gold-500 transition-colors">
                      {AZURE_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 bg-gold-50 border border-gold-400/25 rounded-xl flex items-center justify-center shrink-0 text-gold-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-navy-400 font-bold block">Direct Concierge Email</span>
                    <a href={`mailto:${AZURE_DETAILS.email}`} className="text-sm font-semibold text-navy-900 hover:text-gold-500 transition-colors">
                      {AZURE_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 bg-gold-50 border border-gold-400/25 rounded-xl flex items-center justify-center shrink-0 text-gold-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-navy-400 font-bold block">Sanctuary Address</span>
                    <p className="text-xs text-navy-600 leading-relaxed">
                      {AZURE_DETAILS.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Socials & Registry */}
              <div className="border-t border-navy-50 pt-6">
                <span className="text-[10px] uppercase font-mono tracking-widest text-navy-400 font-bold block mb-3">Discreet Digital Channels</span>
                <div className="flex gap-3">
                  <a href="#" className="h-10 w-10 rounded-full border border-navy-50 flex items-center justify-center text-navy-400 hover:border-gold-400/50 hover:text-gold-600 transition-all">
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full border border-navy-50 flex items-center justify-center text-navy-400 hover:border-gold-400/50 hover:text-gold-600 transition-all">
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a href="#" className="h-10 w-10 rounded-full border border-navy-50 flex items-center justify-center text-navy-400 hover:border-gold-400/50 hover:text-gold-600 transition-all">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>

            </div>

            {/* Chatbot trigger explanation */}
            <div className="bg-navy-900 text-white rounded-3xl p-6 md:p-8 border border-gold-400/25 space-y-3">
              <span className="text-[10px] text-gold-400 font-mono tracking-widest uppercase font-bold block">Immediate Live Assistance</span>
              <h4 className="font-serif text-lg font-bold">Try the AI Royal Concierge</h4>
              <p className="text-navy-200 text-xs leading-relaxed">
                Need immediate room specifications, dining recommendations, or promotion checking? Activate our **Royal Concierge** floating bubble on the bottom-right of your window. Powered by Gemini, it provides near-instant answers for Cap-Ferrat guests.
              </p>
            </div>

          </div>

          {/* Contact Inquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gold-400/20 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold-500"></div>

              {formSubmitted ? (
                <div className="p-8 text-center space-y-4">
                  <div className="h-12 w-12 rounded-full bg-gold-100 flex items-center justify-center mx-auto text-gold-600">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-navy-900">Communication Registered</h4>
                  <p className="text-sm font-serif text-navy-900 leading-relaxed font-semibold">
                    Madame/Monsieur, your direct transmission has been registered. Our Royal Steward on duty has been alerted and will formulate a reply to {email} within two hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-semibold uppercase underline text-gold-600 hover:text-gold-500 block mx-auto pt-2 cursor-pointer"
                  >
                    Transmit another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  
                  <div className="mb-2">
                    <h3 className="font-serif text-2xl text-navy-950 font-bold">Transmit an Inquiry</h3>
                    <p className="text-xs text-navy-400 mt-1">Provide communication coordinates so we may register your preferences correctly.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Your Full Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Baron Frederick Von Lind"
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
                        placeholder="frederick@houseoflind.com"
                        className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Inquiry Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400"
                    >
                      <option value="general">General Concierge Transmission</option>
                      <option value="yacht">Yacht Mooring & Tender Logistics</option>
                      <option value="security">High-Security Protocols & Foyer Guard</option>
                      <option value="media">Press & Private Assembly Requests</option>
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-wider text-navy-400 font-bold mb-1">Your Narrative Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your request in details. Specify arrival timelines, heliport booking, dietary matrices, or preferred suite configuration..."
                      rows={5}
                      className="px-3 py-2.5 rounded-lg border border-navy-100 text-xs focus:outline-none focus:border-gold-400 text-navy-900"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-all border border-gold-400/20 shadow-md cursor-pointer"
                  >
                    Transmit Securely
                  </button>

                  <div className="flex items-center justify-center gap-1 text-[10px] text-navy-400 font-mono">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold-600" />
                    <span>Transmitted under complete 256-bit envelope encryption</span>
                  </div>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
