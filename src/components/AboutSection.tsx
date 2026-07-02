import React, { useState } from 'react';
import { AWARDS_DATA } from '../data';
import { ShieldCheck, Leaf, Eye, HelpCircle, Trophy, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const [show3dTour, setShow3dTour] = useState(false);

  const teamMembers = [
    { name: "Countess Marcelle de Montalembert", role: "Managing Director & Curator", bio: "Bringing over 25 years of luxury advisory across Paris and Monaco, Marcelle oversees the holistic aesthetics, security parameters, and guest confidentiality of the estate.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80" },
    { name: "Chef Jean-Luc Fontaine", role: "Chef de Cuisine (3 Michelin Stars)", bio: "Pioneering wild maritime culinary arts, Chef Fontaine converts coastal herbs and Cap-Ferrat bays' fish into masterpieces at L'Azur.", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&h=400&q=80" },
    { name: "Yusuf Al-Bari", role: "Royal Butler Orchestrator", bio: "Leading our 24/7 dedicated butler ranks, Yusuf ensures absolute anticipatory attention, verifying every noble's preference prior to check-in.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80" }
  ];

  const sustainabilityPoints = [
    { title: "Zero Plastic Riviera", desc: "Our estate implements zero single-use plastics. Guest keycards are carved from sustainable French olive wood." },
    { title: "Ocean-Water Cooling", desc: "A custom geo-thermal loop harvests deep Cap-Ferrat marine waters to cooling thermal lines, reducing electrical footprints by 45%." },
    { title: "L'Azur Organic Gardens", desc: "85% of culinary herbs and micro-greens are harvested directly on-site using organic soil matrices and filtered rainwater." }
  ];

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-white font-sans w-full" id="about-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Centenary of Grandeur ✦</span>
          <h1 className="font-serif text-3xl md:text-6xl text-navy-900 font-medium">The Hotel Story</h1>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
          <p className="text-navy-500 text-sm">Discover the architectural masterpiece constructed in 1922 during Belle Époque grandeur, serving as the supreme summer sanctuary for elite travelers.</p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] text-gold-600 font-mono tracking-widest uppercase font-bold block">Centenary Heritage</span>
            <h2 className="font-serif text-2xl md:text-4xl text-navy-950 font-bold leading-tight">Since 1922, Serving the World’s Discerning Connoisseurs</h2>
            
            <p className="text-navy-600 text-sm leading-relaxed">
              Azure Grand Hotel was commissioned during the peak of the French Riviera’s Golden Age. Strategically built on the narrowest point of Saint-Jean-Cap-Ferrat, our Belle Époque stone architecture was meticulously positioned to receive sunlight and uninterrupted horizons from both the east bay and the west yacht port.
            </p>

            <p className="text-navy-600 text-sm leading-relaxed">
              Over the decades, the estate has played host to world leaders, artists like Matisse and Cocteau, European royalties, and elite stars seeking absolute tranquility. In 2022, we completed a holistic restoration, preserving every hand-painted ceiling mural and Baccarat chandelier while adding state-of-the-art geothermal cooling systems and smart guest foyers.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4 text-center border-t border-navy-50">
              <div>
                <span className="text-3xl font-serif text-gold-600 font-bold block">1922</span>
                <span className="text-[10px] text-navy-400 font-mono uppercase font-semibold">Opened</span>
              </div>
              <div>
                <span className="text-3xl font-serif text-gold-600 font-bold block">48</span>
                <span className="text-[10px] text-navy-400 font-mono uppercase font-semibold">Bespoke Rooms</span>
              </div>
              <div>
                <span className="text-3xl font-serif text-gold-600 font-bold block">3 ★</span>
                <span className="text-[10px] text-navy-400 font-mono uppercase font-semibold">Michelin Stars</span>
              </div>
            </div>
          </div>

          {/* Image and Tour */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold-400/20">
              <img
                src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80"
                alt="Azure Grand Hotel facade and bay"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-navy-950/40 flex items-center justify-center">
                {!show3dTour ? (
                  <button
                    onClick={() => setShow3dTour(true)}
                    className="px-6 py-3.5 bg-white/95 text-navy-900 font-serif font-semibold text-xs tracking-widest uppercase rounded-lg transition-all shadow-xl hover:bg-gold-500 hover:text-navy-950 border border-gold-400/20 flex items-center gap-2 cursor-pointer animate-pulse"
                  >
                    <Eye className="h-4 w-4 text-gold-600" />
                    Launch 360° Virtual Tour
                  </button>
                ) : (
                  <div className="absolute inset-0 bg-navy-950/90 p-6 flex flex-col justify-between text-white">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono font-bold text-gold-400">Interactive Spatial Engine</span>
                      <button onClick={() => setShow3dTour(false)} className="text-xs text-navy-300 hover:text-white">Close Tour</button>
                    </div>
                    
                    {/* Interactive Mock Canvas Tour */}
                    <div className="flex-1 my-4 bg-navy-900 rounded-xl border border-gold-400/10 flex flex-col items-center justify-center text-center p-6 relative">
                      <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80')" }}></div>
                      <div className="relative z-10 space-y-3">
                        <Sparkles className="h-8 w-8 text-gold-400 mx-auto animate-spin" style={{ animationDuration: '8s' }} />
                        <h4 className="font-serif text-lg font-bold">The Royal Grand Foyer</h4>
                        <p className="text-xs text-navy-300 max-w-sm mx-auto">Dragging/viewing is activated. Gaze upon 12-meter vaulted ceilings, Baccarat chandeliers, and custom marble columns.</p>
                        <div className="flex justify-center gap-2 pt-2">
                          <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-[10px] font-mono rounded">Rotate Left</button>
                          <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-[10px] font-mono rounded">Foyer Corridor</button>
                          <button className="px-3 py-1 bg-white/10 hover:bg-white/20 text-[10px] font-mono rounded">Rotate Right</button>
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] text-navy-400 text-center font-mono uppercase">Interactive 3D Render powered by WebGL/Tour</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Team Profiles */}
        <div className="border-t border-navy-100 pt-20 mb-24">
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Custodians of Comfort ✦</span>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-900 font-medium">The Curators & Stewards</h2>
            <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-gold-50/20 p-6 rounded-2xl border border-navy-50 flex flex-col items-center text-center">
                <div className="h-36 w-36 rounded-full overflow-hidden mb-4 border-2 border-gold-400">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] text-gold-600 font-mono uppercase font-bold tracking-wider">{member.role}</span>
                <h4 className="font-serif text-lg font-bold text-navy-950 mt-1 mb-2">{member.name}</h4>
                <p className="text-navy-500 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability Initiatives */}
        <div className="border-t border-navy-100 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] text-gold-600 font-mono tracking-widest uppercase font-bold block">Conscious Heritage</span>
              <h3 className="font-serif text-3xl md:text-4xl text-navy-950 font-bold leading-tight">Preserving the Shimmering Coast</h3>
              <p className="text-navy-600 text-sm leading-relaxed">
                We believe that world-class luxury must exist in pristine balance with the environment. Our sustainability roadmap outlines actions to preserve Cap-Ferrat bays for centuries to come.
              </p>
              <div className="p-4 bg-gold-100/35 border border-gold-400/20 rounded-xl flex gap-3">
                <Leaf className="h-5 w-5 text-gold-600 shrink-0 mt-0.5 animate-pulse" />
                <span className="text-xs text-navy-800 leading-relaxed">
                  Proudly awarded the <strong>Green Globe Platinum Accolade</strong> for four consecutive years, verifying our zero carbon-footprint target.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {sustainabilityPoints.map((pt, i) => (
                <div key={i} className="bg-gold-50/10 p-6 rounded-2xl border border-navy-50">
                  <h4 className="font-serif text-base font-bold text-navy-900 mb-1 flex items-center gap-2">
                    <span className="h-2 w-2 bg-gold-500 rounded-full"></span>
                    {pt.title}
                  </h4>
                  <p className="text-navy-500 text-xs leading-relaxed pl-4">{pt.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
