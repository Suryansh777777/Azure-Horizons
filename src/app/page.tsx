import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Fleet from "@/components/Fleet";
import Destinations from "@/components/Destinations";
import Experiences from "@/components/Experiences";
import Onboard from "@/components/Onboard";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Philosophy />
      <Fleet />
      <Destinations />
      <Experiences />
      <Onboard />
      <Testimonials />
      <Booking />
      {/* <div className="h-screen bg-navy-deep"></div> Placeholder for scrolling */}
      <Footer />
    </main>
  );
}
