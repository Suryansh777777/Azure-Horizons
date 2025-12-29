"use client";

import { FaCalendarAlt, FaPhoneAlt, FaComments } from "react-icons/fa";

export default function Booking() {
  return (
    <section className="relative py-32 px-6 md:px-16 bg-navy-light text-white overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-navy-deep via-navy-light to-navy-light pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-champagne/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
        
        {/* Left: Quick Inquiry Form */}
        <div className="glass-card p-10 border border-seafoam/20 bg-navy-deep/40 backdrop-blur-xl rounded-sm">
            <h3 className="font-serif text-3xl mb-8">Begin Your Journey</h3>
            <form className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-6">
                    <InputField placeholder="First Name" />
                    <InputField placeholder="Last Name" />
                </div>
                <InputField placeholder="Email Address" type="email" />
                <div className="grid grid-cols-2 gap-6">
                    <InputField placeholder="Preferred Dates" type="text" icon={<FaCalendarAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-gold-nautical/50" />} />
                    <InputField placeholder="Guest Count" type="number" />
                </div>
                 <textarea 
                    placeholder="Tell us about your dream itinerary..." 
                    rows={4}
                    className="w-full bg-navy-deep/50 border border-seafoam/30 p-4 text-white placeholder-gray-500 focus:outline-none focus:border-aqua-shimmer transition-all duration-300 font-sans resize-none rounded-sm focus:shadow-[0_0_15px_rgba(77,208,225,0.2)]"
                ></textarea>

                <button 
                    type="submit"
                    className="relative mt-4 py-4 px-8 border border-gold-nautical text-gold-nautical uppercase tracking-[0.2em] overflow-hidden group transition-all duration-500 hover:text-navy-deep"
                >
                    <span className="relative z-10">Request Proposal</span>
                    <div className="absolute inset-0 bg-gold-nautical translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
                </button>
            </form>
        </div>

        {/* Right: Concierge Promise */}
        <div className="flex flex-col justify-center">
            <span className="font-script text-gold-champagne text-4xl mb-4">Your Dedicated Yacht Specialist</span>
            <h2 className="font-serif text-5xl mb-8">Uncompromising Service</h2>
            <p className="font-sans text-gray-400 leading-relaxed mb-12">
                From the moment you inquire until you step off the deck, our dedicated concierge team handles every detail. Private aviation, custom itinerary planning, and special onboard requests are just the beginning.
            </p>

            <div className="space-y-8">
                <ConciergeItem 
                    icon={<FaComments />} 
                    title="24/7 Availability" 
                    desc="Direct access to your specialist via WhatsApp or encrypted channel." 
                />
                <ConciergeItem 
                    icon={<FaPhoneAlt />} 
                    title="Captain Consultation" 
                    desc="Video call with your captain to discuss route preferences pre-booking." 
                />
            </div>

            <div className="mt-12 p-6 bg-gold-nautical/5 border border-gold-nautical/20 rounded-sm">
                <p className="font-sans text-xs text-gold-nautical uppercase tracking-widest mb-2">Current Status</p>
                <p className="font-serif text-xl text-white">Concierge Team Online • <span className="text-aqua-shimmer">Response &lt; 2 Hours</span></p>
            </div>
        </div>
      </div>
    </section>
  );
}

function InputField({ placeholder, type = "text", icon }: { placeholder: string; type?: string; icon?: React.ReactNode }) {
    return (
        <div className="relative">
            <input 
                type={type} 
                placeholder={placeholder} 
                className="w-full bg-navy-deep/50 border border-seafoam/30 p-4 text-white placeholder-gray-500 focus:outline-none focus:border-aqua-shimmer transition-all duration-300 font-sans rounded-sm focus:shadow-[0_0_15px_rgba(77,208,225,0.2)]"
            />
            {icon}
        </div>
    );
}

function ConciergeItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="flex gap-6 items-start group">
            <div className="p-4 bg-white/5 rounded-full text-gold-nautical group-hover:bg-gold-nautical group-hover:text-navy-deep transition-all duration-300">
                {icon}
            </div>
            <div>
                <h4 className="font-serif text-xl text-white mb-2">{title}</h4>
                <p className="font-sans text-sm text-gray-400">{desc}</p>
            </div>
        </div>
    );
}
