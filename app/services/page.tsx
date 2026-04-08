import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import { Star } from "lucide-react";

export default function ServicesPage() {
  const extraTestimonials = [
    { company: "Eswatini College of Technology", text: "Their smart attendance system cut admin time by 70%.", rating: 5 },
    { company: "Manzini Wanderers FC", text: "Cinematic match-day videos that made our fans go wild!", rating: 5 },
    { company: "Kia Ora Eswatini", text: "Branding and photography that instantly elevated our luxury image.", rating: 5 },
    { company: "Reliance Investments", text: "Custom AI dashboard transformed how we monitor portfolios.", rating: 5 },
    { company: "Manzini Central High School", text: "Access control + ID printing in one seamless solution.", rating: 5 },
    { company: "Siphiwe’s Salon", text: "Social media content that doubled our bookings in one month.", rating: 5 },
  ];

  return (
    <main className="bg-[#020617] min-h-screen text-slate-200">
      <Navbar />

      {/* Hero banner that sells */}
      <section className="pt-40 pb-20 px-6 bg-gradient-to-b from-[#020617] to-slate-950">
        <div className="max-w-4xl mx-auto text-center">
          <span className="px-4 py-1 bg-sky-500/10 text-sky-400 text-xs font-bold uppercase tracking-widest rounded-full">Ready to grow?</span>
          <h1 className="text-6xl md:text-7xl font-black text-white mt-6 leading-none">Services that move your business forward</h1>
          <p className="mt-8 text-2xl text-slate-300 max-w-2xl mx-auto">
            From intelligent systems to jaw-dropping media — everything you need to dominate in Eswatini.
          </p>
          <a href="#services" className="mt-12 inline-flex px-10 py-5 bg-white text-slate-900 font-bold rounded-2xl hover:bg-sky-400 hover:text-white transition-all text-lg">
            See All Services
          </a>
        </div>
      </section>

      <Services />   {/* smaller tiles already applied */}

      {/* Massive Testimonials Section */}
      <section className="py-24 bg-slate-950 px-6" id="testimonials">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Real Results from Real Clients</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {extraTestimonials.map((t, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover-lift">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="italic text-slate-300">“{t.text}”</p>
                <p className="mt-8 font-bold text-white">{t.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}