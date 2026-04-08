import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Cpu } from "lucide-react";

export default function ProductsPage() {
  const products = [
    { title: "MoovaGuard Access Control", icon: <ShieldCheck className="w-8 h-8" />, desc: "Enterprise biometric &amp; RFID systems" },
    { title: "MoovaAttend AI Attendance", icon: <Cpu className="w-8 h-8" />, desc: "Smart facial recognition + reporting" },
  ];

  return (
    <main className="bg-[#020617] min-h-screen text-slate-200">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-6xl font-black text-white">Our Products</h1>
          <p className="text-slate-400 mt-4">Ready-to-deploy intelligent systems built in Eswatini</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-20">
          {products.map((product, i) => (
            <div key={i} className="hover-lift group bg-slate-900/40 border border-slate-800 rounded-3xl p-12 flex flex-col items-center text-center">
              <div className="text-sky-400 mb-6">{product.icon}</div>
              <h3 className="text-3xl font-bold text-white group-hover:text-sky-400 transition-colors">{product.title}</h3>
              <p className="text-slate-400 mt-6">{product.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}