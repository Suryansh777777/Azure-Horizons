"use client";

import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import {  GiCompass } from "react-icons/gi";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-navy-deep to-black text-white py-20 px-6 md:px-16 relative overflow-hidden">
      {/* Star Field Effect (Placeholder for canvas/particles) */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-seafoam/10 pt-16">
        
        {/* Brand & Newsletter */}
        <div className="md:col-span-5 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="font-script text-5xl text-gold-champagne">Set Sail</h2>
            <p className="font-sans text-sm text-gray-400 max-w-sm">
              Join our exclusive circle for early access to new routes and fleet additions.
            </p>
          </div>
          
          <div className="relative max-w-md group">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-transparent border-b border-seafoam py-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-gold-nautical transition-colors duration-300 font-sans"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold-nautical text-sm tracking-widest uppercase hover:text-white transition-colors">
              Join
            </button>
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-nautical transition-all duration-500 group-hover:w-full"></div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-gold-champagne">Fleet & Destinations</h4>
            <ul className="flex flex-col gap-4">
              {['The Fleet', 'Mediterranean', 'Caribbean', 'South Pacific', 'Arctic'].map(item => (
                <li key={item}>
                  <Link href="#" className="font-sans text-xs uppercase tracking-widest text-gray-400 hover:text-gold-nautical transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-lg text-gold-champagne">Experience</h4>
            <ul className="flex flex-col gap-4">
              {['Dining', 'Wellness', 'Water Toys', 'Events', 'Concierge'].map(item => (
                <li key={item}>
                  <Link href="#" className="font-sans text-xs uppercase tracking-widest text-gray-400 hover:text-gold-nautical transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-6">
             <h4 className="font-serif text-lg text-gold-champagne">Contact</h4>
             <ul className="flex flex-col gap-4">
                <li className="font-sans text-xs text-gray-400">
                  <span className="block text-gold-nautical mb-1 uppercase tracking-widest">Monaco HQ</span>
                  12 Av. des Spélugues, 98000 Monaco
                </li>
                <li className="font-sans text-xs text-gray-400">
                  <span className="block text-gold-nautical mb-1 uppercase tracking-widest">Inquiries</span>
                  charter@azurehorizons.com
                </li>
             </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-seafoam/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 text-gray-500 text-xs font-sans tracking-widest">
           &copy; {new Date().getFullYear()} Azure Horizons. All Rights Reserved.
        </div>
        
        <div className="flex items-center gap-6">
             <a href="#" className="text-gray-400 hover:text-gold-nautical transition-colors"><FaInstagram size={18} /></a>
             <a href="#" className="text-gray-400 hover:text-gold-nautical transition-colors"><FaTwitter size={18} /></a>
             <a href="#" className="text-gray-400 hover:text-gold-nautical transition-colors"><FaLinkedinIn size={18} /></a>
        </div>

        <div className="flex items-center gap-3 text-gold-nautical/80 font-sans text-xs tracking-widest">
            <GiCompass className="animate-pulse" />
            {/* Placeholder for animated compass */}
            <span>Live Availability: 12 Yachts</span>
        </div>
      </div>
    </footer>
  );
}
