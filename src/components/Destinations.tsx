"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoLocationSharp } from "react-icons/io5";

const destinations = [
  {
    id: "med",
    name: "Mediterranean",
    x: 48, // % from left
    y: 35, // % from top
    description: "Amalfi Coast to Greek Isles",
    season: "May - Sept",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2000&auto=format&fit=crop",
    gradient: "from-blue-900 to-teal-900",
  },
  {
    id: "carib",
    name: "Caribbean",
    x: 28,
    y: 45,
    description: "St. Barths, Bahamas, BVIs",
    season: "Nov - April",
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2000&auto=format&fit=crop",
    gradient: "from-orange-900/50 to-pink-900/50",
  },
  {
    id: "pacific",
    name: "South Pacific",
    x: 85,
    y: 65,
    description: "Fiji, Tahiti, Bora Bora",
    season: "Year Round",
    image: "https://images.unsplash.com/photo-1505881502353-a1986add3732?q=80&w=2000&auto=format&fit=crop",
    gradient: "from-cyan-900/50 to-blue-900/50",
  },
  {
    id: "arctic",
    name: "Arctic & Fjords",
    x: 52,
    y: 15,
    description: "Norway to Svalbard",
    season: "June - August",
    image: "https://images.unsplash.com/photo-1520769945061-0a448c4638ee?q=80&w=2000&auto=format&fit=crop",
    gradient: "from-slate-900 to-gray-800",
  },
  {
    id: "asia",
    name: "SE Asia",
    x: 75,
    y: 45,
    description: "Raja Ampat, Phuket",
    season: "Nov - April",
    image: "https://images.unsplash.com/photo-1589197331516-4d845f3ebdf1?q=80&w=2000&auto=format&fit=crop",
    gradient: "from-emerald-900/50 to-teal-900/50",
  }
];

export default function Destinations() {
  const [activeDestination, setActiveDestination] = useState<typeof destinations[0] | null>(null);

  // Fallback minimalist world map SVG (very simplified abstract shapes)
  const MapSVG = () => (
    <svg viewBox="0 0 1000 500" className="w-full h-full opacity-20 pointer-events-none fill-white">
        <path d="M210,120 Q180,150 220,180 T250,250 T200,350 T280,450 Q350,400 320,300 T400,200 T300,100 Z" /> {/* Americas approximation */}
        <path d="M450,100 Q480,150 460,200 T430,300 T530,350 T550,250 T500,150 T450,100 Z" /> {/* Africa/Europe approx */}
        <path d="M600,100 Q650,80 700,120 T750,200 T650,250 T600,200 T600,100 Z" /> {/* Asia approx */}
        <path d="M750,350 Q800,380 780,420 T720,400 Z" /> {/* Australia approx */}
    </svg>
  );

  return (
    <section className={`relative min-h-screen w-full transition-colors duration-1000 ease-in-out flex items-center justify-center overflow-hidden ${activeDestination ? `bg-gradient-to-br ${activeDestination.gradient}` : "bg-navy-deep"}`}>
       
       {/* Background Map Container */}
       <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <div className="w-[90%] md:w-[70%] aspect-[2/1] relative">
               <MapSVG />
           </div>
       </div>

       {/* Map Overlay & Pins */}
       <div className="relative w-[90%] md:w-[70%] aspect-[2/1] z-10">
           {destinations.map((dest) => (
             <div 
               key={dest.id}
               className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
               style={{ left: `${dest.x}%`, top: `${dest.y}%` }}
               onClick={() => setActiveDestination(dest)}
             >
                {/* Pulse Effect */}
                <div className="absolute inset-0 w-4 h-4 rounded-full bg-gold-nautical animate-ping opacity-75"></div>
                
                {/* Pin Icon */}
                <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className={`text-gold-nautical text-2xl drop-shadow-[0_0_10px_rgba(212,175,55,0.8)] transition-colors ${activeDestination?.id === dest.id ? 'text-white' : ''}`}
                >
                    <IoLocationSharp />
                </motion.div>

                {/* Tooltip Label (Visible on Hover if not active) */}
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <span className="font-serif text-sm tracking-widest text-gold-champagne">{dest.name}</span>
                </div>
             </div>
           ))}
       </div>

       {/* Content Overlay (Slide In) */}
       <AnimatePresence>
         {activeDestination && (
           <motion.div 
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute right-0 top-0 h-full w-full md:w-1/3 bg-navy-deep/90 backdrop-blur-xl border-l border-seafoam p-12 z-20 flex flex-col justify-center"
           >
             <button 
                onClick={(e) => { e.stopPropagation(); setActiveDestination(null); }}
                className="absolute top-10 right-10 text-white font-sans text-xs uppercase tracking-widest hover:text-gold-nautical"
             >
                Close
             </button>

             <div className="flex flex-col gap-6">
                 <h2 className="font-script text-6xl text-gold-champagne">{activeDestination.name}</h2>
                 <div className="w-20 h-[1px] bg-gold-nautical/50"></div>
                 
                 <div className="space-y-4">
                     <div>
                         <span className="block font-sans text-xs text-gray-400 uppercase tracking-widest mb-1">Highlights</span>
                         <p className="font-serif text-2xl text-white">{activeDestination.description}</p>
                     </div>
                     
                     <div>
                         <span className="block font-sans text-xs text-gray-400 uppercase tracking-widest mb-1">Best Season</span>
                         <p className="font-sans text-lg text-white">{activeDestination.season}</p>
                     </div>
                 </div>

                 <button className="mt-8 py-4 border border-gold-nautical text-gold-nautical uppercase tracking-[0.2em] hover:bg-gold-nautical hover:text-navy-deep transition-all">
                    View Itineraries
                 </button>
             </div>
           </motion.div>
         )}
       </AnimatePresence>
    </section>
  );
}
