import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Partners from "@/components/Partners";
import Reviews from "@/components/Reviews";
import Team from "@/components/Team";
import Footer from "@/components/Footer";
import BullPopup from "@/components/BullPopup";   // ← new bull pop-up

export default function Home() {
  return (
    <main className="bg-[#020617] min-h-screen selection:bg-sky-500/30">
      <BullPopup />                     {/* Actual bull with horns – fills screen, auto-disappears after 8s */}
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Partners />
      <Reviews />
      <Team />
      <Footer />
    </main>
  );
}