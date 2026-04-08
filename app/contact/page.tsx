import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-[#020617] min-h-screen text-slate-200">
      <Navbar />

      <section className="pt-40 pb-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-black tracking-tight text-white">Let’s Build Something Great</h1>
          <p className="mt-6 text-2xl text-slate-400">Ngwenya, Eswatini • Ready when you are</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 pb-24">
        {/* Form */}
        <div className="md:col-span-7">
          <form className="space-y-8 bg-slate-900/50 border border-slate-800 rounded-3xl p-12">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="Your Name" className="bg-slate-950 border border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-sky-500" />
              <input type="email" placeholder="Email Address" className="bg-slate-950 border border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-sky-500" />
            </div>
            <input type="text" placeholder="Company / Organization" className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-6 py-4 focus:outline-none focus:border-sky-500" />
            <textarea placeholder="Tell us about your project..." rows={8} className="w-full bg-slate-950 border border-slate-700 rounded-3xl px-6 py-4 focus:outline-none focus:border-sky-500 resize-y" />
            <button type="submit" className="w-full bg-sky-600 hover:bg-sky-500 py-5 rounded-2xl font-bold text-lg transition-all active:scale-95">Send Message</button>
          </form>
        </div>

        {/* Contact Details + Map */}
        <div className="md:col-span-5 space-y-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><MapPin className="text-sky-400" /> Our Location</h3>
            <p className="text-slate-300">Ngwenya, Hhohho Region<br />Kingdom of Eswatini</p>
            
            <div className="mt-8 rounded-2xl overflow-hidden border border-slate-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.8!2d31.123!3d-26.123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDAwJzAwLjAiUyAzMcKwMDAnMDAuMCJF!5e0!3m2!1sen!2s!4v1700000000000"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Moovas Media Location – Ngwenya"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-center">
              <Phone className="w-5 h-5 text-sky-400" />
              <div>
                <p className="font-mono text-xs text-slate-400">PHONE</p>
                <p className="text-white">+268 7812 3456</p>
              </div>
            </div>
            <div className="flex gap-4 items-center">
              <Mail className="w-5 h-5 text-sky-400" />
              <div>
                <p className="font-mono text-xs text-slate-400">EMAIL</p>
                <p className="text-white">info@moovasmedia.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}