"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        // 1. Initial State (Hidden)
        gsap.set(bgRef.current, { scale: 1.1, opacity: 0 }); // Start zoomed in slightly
        if (textRef.current) {
             gsap.set(textRef.current.querySelectorAll(".hero-text"), { y: 50, opacity: 0 });
        }

        // 2. Entrance Animation
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.to(bgRef.current, { 
            scale: 1, 
            opacity: 1, 
            duration: 2.5, 
            ease: "power2.out" 
        })
        .to(
            textRef.current?.querySelectorAll(".hero-text") || [], 
            { y: 0, opacity: 1, duration: 1.5, stagger: 0.2 },
            "-=1.5"
        );

        // 3. Parallax Effect (Scroll)
        // Decoupled from entrance: only moves the Y position
        gsap.to(bgRef.current, {
            y: "20%", // Moves down slower than scroll
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            }
        });

        // 4. Content Parallax (moves faster than bg for depth)
        gsap.to(textRef.current, {
            y: "-50%", 
            opacity: 0,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            }
        });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-navy-deep flex items-center justify-center">
        
        {/* Full Screen Background Image */}
        <div ref={bgRef} className="absolute inset-0 w-full h-full z-0">
             <img 
                src="/images/hero-yacht.png" 
                alt="Luxury Yacht in Azure Waters" 
                className="w-full h-full object-cover"
             />
             {/* Gradient Overlays for Readability & Style */}
             <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/30"></div>
             
             {/* Grain Overlay for Texture (Premium Feel) */}
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        </div>

        {/* Content */}
        <div ref={textRef} className="relative z-10 text-center flex flex-col items-center gap-6 px-4">
            <h1 className="hero-text font-serif text-5xl md:text-8xl text-white tracking-tight drop-shadow-xl">
                AZURE HORIZONS
            </h1>
            <div className="hero-text w-24 h-[1px] bg-gold-champagne/80 my-2"></div>
            <p className="hero-text font-sans text-sm md:text-lg tracking-[0.3em] text-gold-champagne uppercase drop-shadow-md">
                Your Ocean. Your Terms. Your Legacy.
            </p>
            
             <button className="hero-text mt-8 px-8 py-3 border border-white/30 backdrop-blur-sm text-white font-sans text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-navy-deep transition-all duration-300">
                Discover the Fleet
            </button>
        </div>

         {/* Scroll Indicator */}
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-70 animate-bounce-slow">
            <span className="text-[10px] uppercase tracking-widest text-white/60">Scroll</span>
            <span className="h-12 w-[1px] bg-gradient-to-b from-white/60 to-transparent"></span>
         </div>
    </section>
  );
}
