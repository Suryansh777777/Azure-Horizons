"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const yachts = [
  {
    id: 1,
    name: "The Sovereign",
    length: "85m",
    guests: "12 Guests",
    price: "€1.2M / week",
    image: "/images/fleet-sovereign.png",
  },
  {
    id: 2,
    name: "Oceanic Bliss",
    length: "72m",
    guests: "10 Guests",
    price: "€950k / week",
    image: "/images/fleet-bliss.png",
  },
  {
    id: 3,
    name: "Azure Phantom",
    length: "65m",
    guests: "12 Guests",
    price: "€850k / week",
    image: "/images/fleet-phantom.png",
  },
  {
    id: 4,
    name: "Golden Horizon",
    length: "90m",
    guests: "16 Guests",
    price: "€1.5M / week",
    image: "/images/fleet-horizon.png",
  },
  {
    id: 5,
    name: "Serenity Star",
    length: "60m",
    guests: "10 Guests",
    price: "€700k / week",
    image: "/images/fleet-serenity.png",
  },
];

export default function Fleet() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalWidth = sectionRef.current!.scrollWidth - window.innerWidth;
      
      gsap.to(sectionRef.current, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "+=3000", // Drag out the scroll length
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={triggerRef} className="relative h-screen overflow-hidden bg-navy-deep">
       <div className="absolute top-10 left-10 md:left-20 z-10">
            <h2 className="font-serif text-4xl text-gold-champagne">The Fleet</h2>
            <p className="font-sans text-sm text-gray-400 tracking-widest uppercase mt-2">Curated for Excellence</p>
       </div>

      <div ref={sectionRef} className="flex h-full items-center px-[20vw] gap-[10vw] w-fit">
        {yachts.map((yacht) => (
          <YachtCard key={yacht.id} yacht={yacht} />
        ))}
      </div>
    </section>
  );
}

function YachtCard({ yacht }: { yacht: typeof yachts[0] }) {
    const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
    
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Add ripple every 100ms or so (throttling can be added if needed)
        const id = Date.now();
        setRipples((prev) => [...prev.slice(-3), { x, y, id }]); // Keep last 3 ripples
    };

    return (
        <div 
            className="group relative w-[70vw] md:w-[600px] aspect-[4/3] flex-shrink-0 cursor-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setRipples([])}
        >
            {/* Image Container with Overflow Hidden for Ripples */}
            <div className="relative w-full h-full overflow-hidden rounded-sm transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                 <img 
                    src={yacht.image} 
                    alt={yacht.name} 
                    className="w-full h-full object-cover transition-all duration-700 group-hover:brightness-110 group-hover:scale-105"
                 />
                 
                 {/* Ripple Effect Layer */}
                 <div className="absolute inset-0 pointer-events-none mix-blend-overlay">
                    <AnimatePresence>
                        {ripples.map((ripple) => (
                            <motion.div
                                key={ripple.id}
                                initial={{ scale: 0, opacity: 0.5 }}
                                animate={{ scale: 4, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                style={{
                                    position: "absolute",
                                    left: ripple.x,
                                    top: ripple.y,
                                    width: 100,
                                    height: 100,
                                    borderRadius: "50%",
                                    border: "1px solid rgba(255, 255, 255, 0.4)",
                                    transform: "translate(-50%, -50%)",
                                    boxShadow: "0 0 20px rgba(77, 208, 225, 0.2)", // Aqua shimmer
                                }}
                            />
                        ))}
                    </AnimatePresence>
                 </div>
                 
                 {/* Gradient Overlay for Text */}
                 <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
            </div>

            {/* Info */}
            <div className="absolute -bottom-10 left-0 w-full flex justify-between items-end">
                <div>
                    <h3 className="font-script text-4xl text-white group-hover:text-gold-nautical transition-colors duration-300">{yacht.name}</h3>
                    <div className="flex gap-4 mt-2 font-sans text-xs tracking-widest text-gray-300">
                        <span>{yacht.length}</span>
                        <span className="text-gold-nautical">•</span>
                        <span>{yacht.guests}</span>
                    </div>
                </div>
                <button className="px-6 py-2 border border-white/20 text-white font-sans text-xs uppercase tracking-widest group-hover:bg-gold-nautical group-hover:border-gold-nautical group-hover:text-navy-deep transition-all duration-300">
                    Explore
                </button>
            </div>
        </div>
    );
}
