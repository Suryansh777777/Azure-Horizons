"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const yachtRef = useRef<HTMLDivElement>(null);
  const waterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
        // Timeline for initial sequence
        const tl = gsap.timeline();

         // 1. Water caustics fade in (simulated by opacity on the background layer)
         tl.to(waterRef.current, { opacity: 0.6, duration: 2, ease: "power2.inOut" });

        // 2. Text Reveal
        if (textRef.current) {
            tl.fromTo(
                textRef.current.querySelectorAll(".hero-text"),
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power3.out" },
                "-=1"
            );
        }

        // 3. Yacht Rise (Parallax effect linked to scroll, but initial entrance is automatic)
        tl.fromTo(
            yachtRef.current,
            { y: "100%", opacity: 0 },
            { y: "20%", opacity: 1, duration: 2, ease: "power4.out" },
            "-=1"
        );

        // ScrollTrigger for parallax
        gsap.to(yachtRef.current, {
            y: "0%", // Moves up as user scrolls down
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            }
        });

        // Background gradient shift on scroll
        gsap.to(containerRef.current, {
            backgroundColor: "#162447", // Lighter navy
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
        {/* Animated Background (Water Caustics Simulation) */}
        <div ref={waterRef} className="absolute inset-0 opacity-0 pointer-events-none">
            {/* 
                In a real scenario, this would be a video or a WebGL canvas. 
                For now, we use a CSS gradient animation to simulate the "deep water" feel.
            */}
            <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent animate-pulse delay-75 duration-[4s]"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        {/* Content */}
        <div ref={textRef} className="relative z-20 text-center flex flex-col items-center gap-6 px-4">
            <h1 className="hero-text font-serif text-5xl md:text-8xl text-white tracking-tight">
                AZURE HORIZONS
            </h1>
            <p className="hero-text font-sans text-sm md:text-lg tracking-[0.3em] text-gold-champagne uppercase">
                Your Ocean. Your Terms. Your Legacy.
            </p>
        </div>

        {/* Yacht Silhouette / Image */}
        <div ref={yachtRef} className="absolute bottom-0 left-0 w-full h-[60vh] md:h-[80vh] z-10 pointer-events-none">
            {/* Placeholder for Yacht Image. Replace src with actual asset. */}
             {/* Using a placeholder gradient to represent the yacht silhouette for now if image fails */}
            <div className="w-full h-full flex items-end justify-center">
                 <img 
                    src="/images/hero-yacht.png" 
                    alt="Luxury Yacht" 
                    className="max-w-[95%] md:max-w-[85vw] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] translate-y-10"
                 />
            </div>
        </div>
        
         {/* Scroll Indicator */}
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-70">
            <span className="h-16 w-[1px] bg-gradient-to-b from-transparent via-gold-champagne to-transparent"></span>
            <span className="text-[10px] uppercase tracking-widest text-gold-champagne">Scroll</span>
         </div>
    </section>
  );
}
