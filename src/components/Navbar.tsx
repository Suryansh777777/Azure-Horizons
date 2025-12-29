"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const navLinks = [
  { name: "The Fleet", href: "#fleet" },
  { name: "Destinations", href: "#destinations" },
  { name: "Experiences", href: "#experiences" },
  { name: "Onboard", href: "#onboard" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-16 py-6 md:py-8 flex justify-between items-center ${
          isScrolled
            ? "bg-navy-deep/85 backdrop-blur-md py-4 md:py-6 border-b border-seafoam shadow-lg"
            : "bg-transparent mix-blend-mode-difference" // Placeholder for blend mode logic
        }`}
      >
        {/* Logo */}
        <Link href="/" className="z-50">
          <span className="font-serif text-2xl tracking-[0.2em] font-bold text-white uppercase hover:text-gold-champagne transition-colors duration-300">
            Azure Horizons
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative font-sans text-sm tracking-[0.15em] text-white uppercase overflow-hidden"
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-gold-nautical transition-all duration-400 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover:w-full group-hover:-translate-x-1/2 -translate-x-1/2"></span>
            </Link>
          ))}
          
          <button className="relative px-8 py-3 bg-transparent border border-gold-nautical text-gold-nautical font-sans text-xs tracking-[0.2em] uppercase overflow-hidden group transition-all duration-300 hover:bg-gold-nautical hover:text-navy-deep hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <span className="relative z-10">Inquire</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white text-3xl z-50"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <IoClose /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-navy-deep z-40 flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-in-out md:hidden ${
          isMobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="font-serif text-3xl text-white hover:text-gold-nautical transition-colors"
            onClick={() => setIsMobileOpen(false)}
          >
            {link.name}
          </Link>
        ))}
         <button className="mt-8 px-10 py-4 border border-gold-nautical text-gold-nautical font-sans text-sm tracking-[0.2em] uppercase hover:bg-gold-nautical hover:text-navy-deep transition-all">
            Inquire
          </button>
      </div>
    </>
  );
}
