"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!textRef.current) return;

      const words = textRef.current.querySelectorAll(".word");

      // Initial state: Liquid/Distorted
      gsap.set(words, {
        filter: "blur(8px)",
        scale: 1.1,
        y: 20,
        opacity: 0,
        color: "rgba(248, 246, 240, 0.5)", // Pearl White translucent
        transformOrigin: "center center",
      });

      // Animation: Solidify
      gsap.to(words, {
        filter: "blur(0px)",
        scale: 1,
        y: 0,
        opacity: 1,
        color: "#F4E4C1", // Champagne Gold
        duration: 1.5,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 30%",
          scrub: 1,
          toggleActions: "play none none reverse",
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const philosophyText = "Where the journey matters more than the destination.";

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[50vh] py-32 w-full bg-navy-light flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 
          ref={textRef} 
          className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight"
          aria-label={philosophyText}
        >
          {philosophyText.split(" ").map((word, i) => (
            <span key={i} className="word inline-block mr-[0.25em] will-change-transform">
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
