"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    title: "Gourmet Dining",
    subtitle: "Michelin-Star Chefs",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
    gradient: "from-orange-900/40 to-red-900/40",
    image: "/images/exp-gourmet.png",
  },
  {
    id: 2,
    title: "Water Sports",
    subtitle: "Adrenaline on Demand",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    gradient: "from-cyan-900/40 to-blue-900/40",
    image: "/images/exp-watersports.png",
  },
  {
    id: 3,
    title: "Wellness & Spa",
    subtitle: "Rejuvenate at Sea",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    gradient: "from-emerald-900/40 to-teal-900/40",
    image: "/images/exp-wellness.png",
  },
  {
    id: 4,
    title: "Shore Excursions",
    subtitle: "Cultural Immersion",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-2",
    gradient: "from-purple-900/40 to-indigo-900/40",
    image: "/images/exp-shore.png",
  },
  {
    id: 5,
    title: "Open Air Cinema",
    subtitle: "Movies Under the Stars",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
    gradient: "from-yellow-900/40 to-amber-900/40",
    image: "/images/exp-cinema.png",
  },
];

export default function Experiences() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
        cardsRef.current.forEach((card, i) => {
            if (!card) return;

             // Horizon Wipe Animation
             // We use a clip-path revealing from left to right
             gsap.fromTo(card, 
                { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
                { 
                    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                    duration: 1.2,
                    ease: "power3.inOut",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    }
                }
             );
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-32 px-6 md:px-16 bg-navy-deep overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto mb-20 text-center">
        <h2 className="font-serif text-5xl md:text-7xl text-white mb-4">Curated Experiences</h2>
        <p className="font-sans text-sm md:text-base text-gold-champagne tracking-[0.3em] uppercase">Beyond the Ordinary</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {experiences.map((exp, i) => (
          <div
            key={exp.id}
            ref={(el) => { cardsRef.current[i] = el }} // Correctly assign ref to array element
            className={`relative group overflow-hidden border border-white/10 glass-card bg-navy-light ${exp.colSpan} ${exp.rowSpan} cursor-none`}
          >
            {/* Image Background */}
            <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${exp.image})` }}
            ></div>

            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} opacity-60 group-hover:opacity-40 transition-opacity duration-500 z-10`}></div>

            {/* Content Container */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="font-serif text-3xl text-white mb-2">{exp.title}</h3>
                <p className="font-sans text-xs text-gold-champagne uppercase tracking-widest opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {exp.subtitle}
                </p>
            </div>

            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shine z-30 pointer-events-none"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
