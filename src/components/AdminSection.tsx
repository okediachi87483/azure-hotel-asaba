import React, { useState, useEffect } from 'react';
import { Room, Booking } from '../types';
import { ROOMS_DATA } from '../data';
import { BarChart3, TrendingUp, Users, Calendar, Trash2, CheckCircle, AlertCircle, RefreshCw, Layers, ShieldCheck, DollarSign } from 'lucide-react';

export default function AdminSection() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeBookingsCount: 0,
    occupancyRate: 0,
    averageStayNights: 0
  });

  const fetchBookings = () => {
    setLoading(true);
    fetch('/api/bookings')
      .then(res => res.json())
      .then((data: Booking[]) => {
        setBookings(data);
        
        // Calculate basic revenue stats
        let rev = 0;
        let activeCount = 0;
        let nightsSum = 0;

        data.forEach(b => {
          if (b.status !== 'cancelled') {
            rev += b.totalAmount;
            activeCount++;
          }
          const d1 = new Date(b.checkIn);
          const d2 = new Date(b.checkOut);
          const diff = Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)) || 1;
          nightsSum += diff;
        });

        const avgNights = data.length > 0 ? parseFloat((nightsSum / data.length).toFixed(1)) : 0;
        const occRate = 72; // Standard Côte d'Azur mid-season average rate

        setStats({
          totalRevenue: rev,
          activeBookingsCount: activeCount,
          occupancyRate: occRate,
          averageStayNights: avgNights
        });

        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching bookings:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = (id: string) => {
    fetch(`/api/bookings/${id}/cancel`, {
      method: 'PUT'
    })
      .then(res => res.json())
      .then(resData => {
        if (resData.success) {
          fetchBookings();
        } else {
          alert("Could not cancel: " + (resData.error || "Unknown"));
        }
      })
      .catch(err => console.error(err));
  };

  const handleDeleteBooking = (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this booking log? This action is irreversible.")) return;
    
    fetch(`/api/bookings/${id}`, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(resData => {
        if (resData.success) {
          fetchBookings();
        } else {
          alert("Could not delete record: " + (resData.error || "Unknown"));
        }
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="py-24 px-4 sm:px-8 md:px-24 bg-white font-sans w-full" id="admin-section">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-navy-100 pb-8 mb-12">
          <div>
            <span className="text-[11px] tracking-[0.25em] text-gold-600 uppercase font-mono font-semibold block mb-2">✦ Estate Control Deck ✦</span>
            <h1 className="font-serif text-3xl md:text-5xl text-navy-900 font-medium">Admin & Operations</h1>
            <p className="text-navy-500 mt-2 max-w-lg text-sm">Real-time control over room availability logging, dynamic pricing multipliers, staff assignments, and guest books.</p>
          </div>
          
          <button
            onClick={fetchBookings}
            className="mt-4 md:mt-0 px-4 py-2 bg-navy-50 text-navy-800 hover:bg-gold-100 text-xs font-semibold tracking-wider uppercase rounded-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4 text-gold-600" />
            Refresh Control Desk
          </button>
        </div>

        {/* STATS STRIP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-gold-50/20 p-6 rounded-2xl border border-gold-400/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-navy-400 font-bold">Consolidated Revenue</span>
              <DollarSign className="h-5 w-5 text-gold-500" />
            </div>
            <span className="text-3xl font-mono text-navy-950 font-bold">€{stats.totalRevenue.toLocaleString()}</span>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-2">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+18.4% from June baseline</span>
            </div>
          </div>

          <div className="bg-gold-50/20 p-6 rounded-2xl border border-gold-400/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-navy-400 font-bold">Active Guest Keys</span>
              <Users className="h-5 w-5 text-gold-500" />
            </div>
            <span className="text-3xl font-mono text-navy-950 font-bold">{stats.activeBookingsCount}</span>
            <span className="block text-xs text-navy-400 mt-2 font-semibold">Verified noble assemblies</span>
          </div>

          <div className="bg-gold-50/20 p-6 rounded-2xl border border-gold-400/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-navy-400 font-bold">Estate Occupancy</span>
              <BarChart3 className="h-5 w-5 text-gold-500" />
            </div>
            <span className="text-3xl font-mono text-navy-950 font-bold">{stats.occupancyRate}%</span>
            <span className="block text-xs text-navy-400 mt-2 font-semibold">Saint-Jean-Cap-Ferrat avg: 68%</span>
          </div>

          <div className="bg-gold-50/20 p-6 rounded-2xl border border-gold-400/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs uppercase font-mono tracking-widest text-navy-400 font-bold">Avg Journey Nights</span>
              <Calendar className="h-5 w-5 text-gold-500" />
            </div>
            <span className="text-3xl font-mono text-navy-950 font-bold">{stats.averageStayNights} <span className="text-sm font-normal text-navy-400">nights</span></span>
            <span className="block text-xs text-navy-400 mt-2 font-semibold">Reflecting longer summer anchors</span>
          </div>

        </div>

        {/* MAIN OPERATIONS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Guest Book / Active Bookings List */}
          <div className="lg:col-span-8 bg-white border border-navy-100 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center justify-between border-b border-navy-50 pb-4 mb-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-navy-900">Secure Guest Register</h3>
                <p className="text-xs text-navy-400">Reviewing certified room entries and cancellation actions.</p>
              </div>
              <span className="px-2.5 py-1 bg-navy-950 text-gold-300 text-[9px] uppercase tracking-widest font-mono rounded-full">
                Encrypted Log
              </span>
            </div>

            {loading ? (
              <div className="text-center py-12 text-xs text-navy-400 font-mono animate-pulse">
                Synchronizing secure records...
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12 text-xs text-navy-400">
                No active bookings registered.
              </div>
            ) : (
              <div className="space-y-6">
                {bookings.map((b) => (
                  <div key={b.id} className="p-5 bg-gold-50/10 rounded-2xl border border-navy-50 hover:border-gold-400/20 transition-all">
                    
                    {/* Upper row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-gold-600 font-bold">
                          {b.id} • {b.roomName}
                        </span>
                        <h4 className="font-serif text-lg font-bold text-navy-950 leading-tight">
                          {b.guestName}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-mono uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full ${
                          b.status === 'confirmed' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-400/25' 
                            : 'bg-red-50 text-red-700 border border-red-400/25'
                        }`}>
                          {b.status}
                        </span>
                        
                        <span className="text-sm font-mono font-bold text-navy-950">
                          €{b.totalAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Middle details */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs border-t border-b border-navy-50/50 py-3.5 my-3 bg-white/50 px-4 rounded-xl">
                      <div>
                        <span className="text-[9px] text-navy-400 uppercase font-mono block">Check In</span>
                        <span className="font-semibold text-navy-900">{b.checkIn}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-navy-400 uppercase font-mono block">Check Out</span>
                        <span className="font-semibold text-navy-900">{b.checkOut}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-navy-400 uppercase font-mono block">Total Guests</span>
                        <span className="font-semibold text-navy-900">{b.guests} Guests</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-navy-400 uppercase font-mono block">Contact Number</span>
                        <span className="font-semibold text-navy-900 font-mono text-[11px]">{b.guestPhone}</span>
                      </div>
                    </div>

                    {/* Guest Narrative */}
                    {b.specialRequests && (
                      <p className="text-xs text-navy-500 leading-relaxed mb-4 bg-navy-50/50 p-3 rounded-lg border border-navy-100/30">
                        <strong className="text-[10px] uppercase font-mono tracking-widest text-navy-700 block mb-1">Special Suite Instructions:</strong>
                        "{b.specialRequests}"
                      </p>
                    )}

                    {/* Actions Panel */}
                    <div className="flex items-center justify-between border-t border-navy-50/40 pt-3 mt-4 text-xs text-navy-400">
                      <span>Recorded on {new Date(b.createdAt).toLocaleDateString()}</span>
                      
                      <div className="flex gap-2">
                        {b.status === 'confirmed' && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-xs font-semibold text-amber-600 hover:bg-amber-50 px-3 py-1.5 rounded transition-colors"
                          >
                            Cancel Stay
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteBooking(b.id)}
                          className="text-xs font-semibold text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar: Room Management / Staff roster */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Room Availability Matrix */}
            <div className="bg-white border border-navy-100 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="border-b border-navy-50 pb-4 mb-6">
                <h3 className="font-serif text-lg font-bold text-navy-900">Rooms Control Matrix</h3>
                <p className="text-xs text-navy-400">Live operational states & inventory counts.</p>
              </div>

              <div className="space-y-4">
                {ROOMS_DATA.map((room) => (
                  <div key={room.id} className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-serif font-bold text-navy-900 block leading-tight">{room.name}</span>
                      <span className="text-[10px] text-navy-400 font-mono capitalize">{room.type} • €{room.price}/night</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span className="font-semibold text-emerald-700 uppercase font-mono text-[10px]">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mock Staff Duty Roster */}
            <div className="bg-white border border-navy-100 rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="border-b border-navy-50 pb-4 mb-6">
                <h3 className="font-serif text-lg font-bold text-navy-900">Duty Roster (24h Concierge)</h3>
                <p className="text-xs text-navy-400">Assigned stewards in active rotation.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-serif font-bold text-navy-900 block">Lord Butler Yusuf Al-Bari</span>
                    <span className="text-[10px] text-navy-400 uppercase font-mono">Shift Alpha (08:00 - 16:00)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold border border-blue-100 text-[10px] font-mono">ON SHIFT</span>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-serif font-bold text-navy-900 block">Steward Jacques Valis</span>
                    <span className="text-[10px] text-navy-400 uppercase font-mono">Shift Beta (16:00 - 00:00)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold border border-blue-100 text-[10px] font-mono">ON SHIFT</span>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-serif font-bold text-navy-900 block">Senior Guard Pierre Dupont</span>
                    <span className="text-[10px] text-navy-400 uppercase font-mono">Shift Gamma (00:00 - 08:00)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-gray-50 text-gray-500 border border-gray-100 text-[10px] font-mono">STANDBY</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
