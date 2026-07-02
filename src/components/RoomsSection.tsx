import React, { useState } from 'react';
import { ROOMS_DATA } from '../data';
import { Room } from '../types';
import { Star, Shield, Maximize, Eye, Users, Layers, Award, CheckCircle, X, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

interface RoomsSectionProps {
  onSelectRoom: (room: Room) => void;
  onBookNow: (room: Room) => void;
}

export default function RoomsSection({ onSelectRoom, onBookNow }: RoomsSectionProps) {
  const [filterType, setFilterType] = useState<'all' | 'room' | 'suite' | 'villa'>('all');
  const [maxGuestsFilter, setMaxGuestsFilter] = useState<number>(0);
  const [viewFilter, setViewFilter] = useState<string>('all');
  
  // Image index tracking for each card
  const [cardImageIndexes, setCardImageIndexes] = useState<{ [roomId: string]: number }>({});

  // Room Comparison Feature
  const [comparisonList, setComparisonList] = useState<Room[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  const handleNextImage = (roomId: string, imagesLength: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImageIndexes(prev => {
      const current = prev[roomId] || 0;
      return { ...prev, [roomId]: (current + 1) % imagesLength };
    });
  };

  const handlePrevImage = (roomId: string, imagesLength: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImageIndexes(prev => {
      const current = prev[roomId] || 0;
      return { ...prev, [roomId]: (current - 1 + imagesLength) % imagesLength };
    });
  };

  const toggleCompare = (room: Room, e: React.MouseEvent) => {
    e.stopPropagation();
    setComparisonList(prev => {
      const isAlreadyIn = prev.some(r => r.id === room.id);
      if (isAlreadyIn) {
        return prev.filter(r => r.id !== room.id);
      } else {
        if (prev.length >= 3) {
          alert("You can compare up to 3 accommodations at once.");
          return prev;
        }
        return [...prev, room];
      }
    });
  };

  // Filter logic
  const filteredRooms = ROOMS_DATA.filter(room => {
    if (filterType !== 'all' && room.type !== filterType) return false;
    if (maxGuestsFilter > 0 && room.maxGuests < maxGuestsFilter) return false;
    if (viewFilter !== 'all' && !room.view.toLowerCase().includes(viewFilter.toLowerCase())) return false;
    return true;
  });

  const uniqueViews = ['all', 'Sea', 'Bay', 'Yacht', 'Beach'];

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-white font-sans w-full" id="rooms-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Sea-Facing Masterworks ✦</span>
          <h1 className="font-serif text-3xl md:text-6xl text-navy-900 font-medium">Accommodations & Estates</h1>
          <div className="w-12 h-[2px] bg-gold-400 mx-auto mt-4 mb-4"></div>
          <p className="text-navy-500 text-sm">Every lodging at Azure Grand Hotel offers premium bespoke butler services, custom marble bathrooms, and a private path to Saint-Jean-Cap-Ferrat bays.</p>
        </div>

        {/* Filters and Comparison Bar */}
        <div className="bg-gold-50/40 p-6 rounded-2xl border border-gold-400/10 mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex flex-wrap gap-3 items-center">
            
            {/* Type selector */}
            <div className="flex bg-white rounded-lg p-1 border border-navy-50">
              {(['all', 'room', 'suite', 'villa'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-md transition-all cursor-pointer ${
                    filterType === t 
                      ? 'bg-navy-900 text-white shadow-sm' 
                      : 'text-navy-500 hover:text-navy-900'
                  }`}
                >
                  {t}s
                </button>
              ))}
            </div>

            {/* Guests Filter */}
            <select
              value={maxGuestsFilter}
              onChange={(e) => setMaxGuestsFilter(Number(e.target.value))}
              className="bg-white text-xs font-semibold px-4 py-2.5 rounded-lg border border-navy-50 focus:outline-none"
            >
              <option value={0}>Any Occupancy</option>
              <option value={2}>Min 2 Guests</option>
              <option value={4}>Min 4 Guests</option>
              <option value={6}>Min 6 Guests (Villas)</option>
            </select>

            {/* View Filter */}
            <select
              value={viewFilter}
              onChange={(e) => setViewFilter(e.target.value)}
              className="bg-white text-xs font-semibold px-4 py-2.5 rounded-lg border border-navy-50 focus:outline-none capitalize"
            >
              {uniqueViews.map((v) => (
                <option key={v} value={v}>
                  {v === 'all' ? 'Any Horizon View' : `${v} Outlook`}
                </option>
              ))}
            </select>

          </div>

          {/* Comparison trigger */}
          <div className="flex items-center gap-3">
            {comparisonList.length > 0 && (
              <button
                onClick={() => setShowComparisonModal(true)}
                className="bg-gold-500 hover:bg-gold-600 text-navy-950 text-xs font-bold tracking-widest uppercase px-5 py-2.5 rounded-lg border border-gold-400/20 shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <Layers className="h-4 w-4" />
                Compare ({comparisonList.length})
              </button>
            )}
            <span className="text-xs text-navy-400 font-mono">
              {filteredRooms.length} sanctuaries found
            </span>
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filteredRooms.map((room) => {
            const activeImgIdx = cardImageIndexes[room.id] || 0;
            const isInCompare = comparisonList.some(r => r.id === room.id);

            return (
              <div 
                key={room.id} 
                className="bg-white rounded-3xl overflow-hidden border border-navy-100/50 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col md:flex-row h-auto md:h-[350px]"
              >
                
                {/* Image Carousel */}
                <div className="relative w-full md:w-[45%] h-64 md:h-full bg-navy-900 shrink-0 overflow-hidden">
                  <img
                    src={room.images[activeImgIdx]}
                    alt={`${room.name} image ${activeImgIdx}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Left-Right Arrows */}
                  <button
                    onClick={(e) => handlePrevImage(room.id, room.images.length, e)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-navy-950/60 p-1.5 rounded-full text-white hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    onClick={(e) => handleNextImage(room.id, room.images.length, e)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-navy-950/60 p-1.5 rounded-full text-white hover:bg-gold-500 hover:text-navy-950 transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  {/* Dot indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 bg-navy-950/40 px-2 py-1 rounded-full">
                    {room.images.map((_, i) => (
                      <span 
                        key={i} 
                        className={`h-1.5 w-1.5 rounded-full transition-all ${i === activeImgIdx ? 'bg-gold-400 w-3' : 'bg-white/50'}`}
                      ></span>
                    ))}
                  </div>

                  {/* Top tags */}
                  <div className="absolute top-4 left-4 bg-navy-900/95 border border-gold-400/20 text-gold-300 text-[9px] uppercase tracking-widest font-mono px-3 py-1.5 rounded-full">
                    {room.highlight}
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] tracking-widest uppercase font-mono text-gold-600 font-bold">{room.type} • {room.size}m² • Max {room.maxGuests} Guests</span>
                      <div className="flex items-center gap-1 text-gold-500 text-xs">
                        <Star className="h-3.5 w-3.5 fill-gold-500" />
                        <span className="font-semibold font-mono">{room.rating}</span>
                      </div>
                    </div>

                    <h3 
                      className="font-serif text-2xl text-navy-900 font-bold mb-2 group-hover:text-gold-500 transition-colors cursor-pointer"
                      onClick={() => onSelectRoom(room)}
                    >
                      {room.name}
                    </h3>

                    <p className="text-navy-500 text-xs leading-relaxed line-clamp-2 mb-4">
                      {room.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {room.amenities.slice(0, 3).map((am, i) => (
                        <span key={i} className="text-[9px] bg-navy-50 text-navy-800 px-2.5 py-1 rounded font-semibold font-mono border border-navy-100/30">
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and CTAs */}
                  <div className="border-t border-navy-50 pt-4 flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-navy-400 block leading-none">Prestige Rate</span>
                      <span className="text-xl font-mono text-navy-900 font-bold">€{room.price} <span className="text-xs text-navy-400 font-normal">/ night</span></span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => toggleCompare(room, e)}
                        className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
                          isInCompare 
                            ? 'bg-gold-50 border-gold-400 text-gold-600' 
                            : 'border-navy-100 text-navy-400 hover:border-gold-400/50 hover:text-gold-500'
                        }`}
                        title={isInCompare ? "Remove from comparison" : "Add to comparison"}
                      >
                        <Layers className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => onSelectRoom(room)}
                        className="px-4 py-2.5 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 text-xs font-bold tracking-widest uppercase rounded-lg transition-colors border border-gold-400/20 cursor-pointer"
                      >
                        Explore
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* COMPARISON MODAL */}
        {showComparisonModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
            <div className="bg-white rounded-3xl border border-gold-400/30 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 flex flex-col justify-between">
              
              <div className="flex items-center justify-between border-b border-navy-50 pb-4 mb-6">
                <div>
                  <h3 className="font-serif text-2xl text-navy-900 font-bold">Sanctuary Comparison</h3>
                  <p className="text-xs text-navy-400">Comparing side-by-side rates, space, views, and exclusive inclusions.</p>
                </div>
                <button
                  onClick={() => setShowComparisonModal(false)}
                  className="p-1.5 rounded-full hover:bg-navy-50 text-navy-500"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Side by side columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {comparisonList.map((room) => (
                  <div key={room.id} className="border border-navy-50 rounded-2xl p-5 bg-gold-50/10 flex flex-col justify-between">
                    <div>
                      <div className="h-32 rounded-xl overflow-hidden mb-4 bg-navy-900">
                        <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="font-serif text-lg font-bold text-navy-900 mb-1 leading-tight">{room.name}</h4>
                      <span className="text-sm font-mono text-gold-600 font-bold block mb-4">€{room.price} / night</span>
                      
                      <div className="space-y-3.5 text-xs text-navy-700 border-t border-navy-50 pt-4">
                        <div className="flex justify-between">
                          <span className="text-navy-400 uppercase font-mono text-[9px]">Space:</span>
                          <span className="font-semibold">{room.size} sq meters</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-400 uppercase font-mono text-[9px]">Horizon Outlook:</span>
                          <span className="font-semibold text-right max-w-[150px]">{room.view}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-400 uppercase font-mono text-[9px]">Imperial Bed:</span>
                          <span className="font-semibold">{room.bedType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-400 uppercase font-mono text-[9px]">Occupancy:</span>
                          <span className="font-semibold">Max {room.maxGuests} Guests</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-navy-50">
                        <span className="text-[10px] text-navy-400 uppercase font-bold font-mono block mb-2">Key Inclusion:</span>
                        <ul className="space-y-1">
                          {room.amenities.slice(0, 3).map((am, idx) => (
                            <li key={idx} className="text-xs text-navy-600 flex items-center gap-1">
                              <span className="h-1.5 w-1.5 bg-gold-500 rounded-full"></span>
                              {am}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2">
                      <button
                        onClick={() => {
                          setShowComparisonModal(false);
                          onBookNow(room);
                        }}
                        className="w-full py-2 bg-navy-900 hover:bg-gold-500 text-white hover:text-navy-950 font-semibold text-xs uppercase tracking-widest rounded-lg transition-colors border border-gold-400/20 cursor-pointer"
                      >
                        Reserve Sanctuary
                      </button>
                      
                      <button
                        onClick={(e) => toggleCompare(room, e)}
                        className="w-full py-1.5 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        Remove Column
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-navy-50 pt-4 text-center">
                <button
                  onClick={() => {
                    setComparisonList([]);
                    setShowComparisonModal(false);
                  }}
                  className="text-xs text-navy-400 hover:text-navy-900 font-semibold uppercase tracking-wider underline cursor-pointer"
                >
                  Clear all compared items
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
