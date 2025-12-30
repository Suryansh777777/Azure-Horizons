"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    id: 1,
    title: "Infinity Pool",
    description: "Merge with the horizon in our temperature-controlled infinity pool.",
    detail: "Main Deck Aft",
    image: "/images/onboard-pool.png",
  },
  {
    id: 2,
    title: "Sky Lounge",
    description: "Panoramic views paired with a curated selection of rare vintages.",
    detail: "Bridge Deck",
    image: "/images/onboard-sky.png",
  },
  {
    id: 3,
    title: "Master Suite",
    description: "A sanctuary of silence with private terrace and panoramic glazing.",
    detail: "Owner's Deck",
    image: "/images/onboard-suite.png",
  },
  {
    id: 4,
    title: "Gourmet Galley",
    description: "Michelin-grade facilities for our world-class culinary team.",
    detail: "Main Deck",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Water Toys",
    description: "From jet skis to submersible scooters, adventure awaits.",
    detail: "Lower Deck Beach Club",
    image: "https://images.unsplash.com/photo-1517524008436-bbdb41eef793?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Sun Deck",
    description: "Jacuzzi, sunpads, and open-air cinema under the stars.",
    detail: "Sun Deck",
    image: "https://images.unsplash.com/photo-1563720233215-6de12543e3f4?q=80&w=2000&auto=format&fit=crop",
  },
];

export default function Onboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
        // Pin the section
        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top top",
            end: `+=${features.length * 100}%`, // Scroll distance proportional to items
            pin: true,
            scrub: true,
            onUpdate: (self) => {
                // Calculate active index based on scroll progress
                const index = Math.min(
                    features.length - 1,
                    Math.floor(self.progress * features.length)
                );
                setActiveFeature(index);
            }
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-navy-light flex overflow-hidden">
        {/* Left Content (Text) */}
        <div ref={leftRef} className="w-full md:w-1/2 h-full flex flex-col justify-center px-12 md:px-24 z-10 relative">
             <div className="absolute top-0 left-0 w-full h-full bg-navy-deep/90 backdrop-blur-sm -z-10 md:hidden"></div> {/* Mobile bg overlay */}
             
             {features.map((feature, i) => (
                 <div 
                    key={feature.id}
                    className={`transition-all duration-700 absolute inset-0 flex flex-col justify-center px-12 md:px-24 ${i === activeFeature ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                 >
                     <span className="font-sans text-xs text-gold-nautical uppercase tracking-[0.2em] mb-4">{feature.detail}</span>
                     <h2 className="font-serif text-5xl md:text-7xl text-white mb-6">{feature.title}</h2>
                     <p className="font-sans text-lg text-gray-300 leading-relaxed max-w-md">{feature.description}</p>
                 </div>
             ))}

            {/* Progress Indicator */}
             <div className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 h-[200px] w-[1px] bg-white/10 hidden md:block">
                 <div 
                    className="w-full bg-gold-nautical transition-all duration-300 ease-out"
                    style={{ height: `${((activeFeature + 1) / features.length) * 100}%` }}
                 ></div>
             </div>
        </div>

        {/* Right Content (Visual) */}
        <div ref={rightRef} className="absolute inset-0 md:static md:w-1/2 h-full">
            {features.map((feature, i) => (
                <div 
                    key={feature.id}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out flex items-center justify-center ${i === activeFeature ? "opacity-100" : "opacity-0"}`}
                >
                    {/* Background Image */}
                    <img 
                        src={feature.image} 
                        alt={feature.title} 
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Placeholder for Item Number (Subtle) */}
                    <div className="relative text-white/10 font-serif text-9xl select-none z-10">
                         {i + 1}
                    </div>

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-navy-light mix-blend-multiply z-20"></div>
                </div>
            ))}
        </div>
    </section>
  );
}
