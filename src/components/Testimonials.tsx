"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    quote: "The absolute pinnacle of freedom. The crew anticipated our needs before we even realized them.",
    author: "Alexander V.",
    location: "Monaco Grand Prix",
    yacht: "The Sovereign",
    rating: 5,
  },
  {
    id: 2,
    quote: "Waking up to a different paradise every morning changed my perspective on life completely.",
    author: "Isabella R.",
    location: "Maldives Atolls",
    yacht: "Oceanic Bliss",
    rating: 5,
  },
  {
    id: 3,
    quote: "Impeccable service, stunning interiors, and a culinary journey that rivaled Michelin stars.",
    author: "Jonathan L.",
    location: "French Riviera",
    yacht: "Azure Phantom",
    rating: 5,
  },
  {
    id: 4,
    quote: "There is no better way to disconnect from the world and reconnect with yourself.",
    author: "Sophia M.",
    location: "Greek Cyclades",
    yacht: "Golden Horizon",
    rating: 5,
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative py-32 bg-navy-deep overflow-hidden">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
           {/* In production, this would be a slow-motion video of calm water */}
           <div className="w-full h-full bg-gradient-to-br from-blue-900 to-black animate-pulse duration-[10s]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10 text-center">
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-4">The Captain&apos;s Log</h2>
            <p className="font-sans text-sm text-gold-nautical uppercase tracking-[0.2em]">Stories from the Sea</p>
      </div>

      <div className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing pl-[10vw]">
        <motion.div 
            className="flex gap-8 w-fit pr-20"
            drag="x"
            dragConstraints={{ right: 0, left: -1500 }} // Rough estimate, needs dynamic calculation in prod
            whileTap={{ cursor: "grabbing" }}
        >
            {testimonials.map((t, i) => (
                <div 
                    key={t.id} 
                    className="relative w-[80vw] md:w-[500px] flex-shrink-0 animate-sway"
                    style={{ animationDelay: `${i * 0.5}s` }}
                >
                    <div className="glass-card border border-white/10 p-12 bg-white/5 backdrop-blur-md rounded-sm relative group transition-all duration-300 hover:bg-white/10">
                        {/* Quote Icon */}
                        <div className="absolute top-8 left-8 text-6xl font-serif text-white/10">“</div>
                        
                        <div className="flex gap-1 mb-6 text-gold-nautical text-xs">
                             {[...Array(t.rating)].map((_, i) => <FaStar key={i} />)}
                        </div>

                        <p className="font-serif text-2xl text-white leading-relaxed mb-8 relative z-10">
                            {t.quote}
                        </p>

                        <div className="border-t border-white/10 pt-6 flex justify-between items-end">
                            <div>
                                <h4 className="font-script text-3xl text-gold-champagne mb-1">{t.author}</h4>
                                <p className="font-sans text-xs text-gray-400 uppercase tracking-widest">{t.location}</p>
                            </div>
                            <span className="font-sans text-[10px] text-gray-500 uppercase tracking-widest text-right">
                                {t.yacht}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes sway {
            0%, 100% { transform: rotate(-1deg) translateY(0); }
            50% { transform: rotate(1deg) translateY(-10px); }
        }
        .animate-sway {
            animation: sway 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
