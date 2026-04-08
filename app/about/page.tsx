// app/about/page.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { CheckCircle2, Target, Eye, Users, MapPin, Award, TrendingUp } from "lucide-react";

export default function AboutPage() {
  const staff = [
    { name: "Banele Sydney Mngometulu", role: "Director", bio: "Leading the strategic vision and technological integration of Moovas Media Group.", photo: "/images/team/banele-sydney-mngometulu.jpg" },
    { name: "Andile Nkhosinathi Dlamini", role: "Head of Human Capital", bio: "Fostering talent and organizational culture to drive innovation.", photo: "/images/team/andile-nkhosinathi-dlamini.jpg" },
    { name: "Takhona Dlamini", role: "Head of Finance & Accounts", bio: "Managing fiscal health and sustainable growth strategies.", photo: "/images/team/takhona-dlamini.jpg" },
    { name: "Melusi Ngwenya", role: "Head of Business Development", bio: "Expanding our footprint across Eswatini through strategic partnerships.", photo: "/images/team/melusi-ngwenya.jpg" },
    { name: "Qobolwakhe Shongwe", role: "Head of Graphics", bio: "Defining the visual language and identity of our premier clients.", photo: "/images/team/qobolwakhe-shongwe.jpg" },
    { name: "Mthobisi Suarez Shiba", role: "Head of Photography", bio: "Capturing the essence of brands through cinematic high-resolution imagery.", photo: "/images/team/mthobisi-suarez-shiba.jpg" },
    { name: "Saneliso Joseph Surtee", role: "Head of Videography", bio: "Crafting powerful narratives through high-impact motion picture production.", photo: "/images/team/saneliso-joseph-surtee.jpg" },
    { name: "Meluleki M Gama", role: "Head of Systems & Development", bio: "The architect behind our smart digital infrastructure and software solutions.", photo: "/images/team/meluleki-m-gama.jpg" },
    { name: "Siphiwayinkhosi Mnisi", role: "Office Administrator", bio: "Ensuring operational efficiency and seamless client service delivery.", photo: "/images/team/siphiwayinkhosi-mnisi.jpg" },
  ];

  return (
    <main className="bg-[#020617] min-h-screen text-slate-200">
      <Navbar />

      {/* 1. Hero / Team Photo Section */}
      <section className="relative pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[60vh] w-full rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl mb-16">
            <Image 
              src="/images/about/about-team.jpg" 
              alt="Moovas Media Leadership" 
              fill 
              className="object-cover" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
            <div className="absolute bottom-12 left-12">
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">OUR PEOPLE.</h1>
              <p className="text-sky-400 font-mono tracking-widest uppercase mt-2">The Moovas Collective</p>
            </div>
          </div>

          {/* 2. Enhanced Company Profile Summary */}
          <div className="grid md:grid-cols-2 gap-16 items-start mb-32">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">About Moovas Media</h2>
              <div className="space-y-6 text-lg leading-relaxed text-slate-400">
                <p>
                  Founded in 2026 in Ngwenya, Eswatini, Moovas Media is a pioneering creative and technology-driven agency. 
                  We seamlessly blend cinematic storytelling with intelligent digital systems to help businesses, schools, 
                  and organizations across the Kingdom achieve outstanding visibility, engagement, and operational excellence.
                </p>
                <p>
                  From high-impact videography and photography to enterprise-grade access control and custom AI solutions, 
                  we deliver end-to-end digital transformation with Swazi pride and global standards.
                </p>
              </div>

              <div className="flex items-center gap-4 p-6 bg-slate-900/50 rounded-2xl border border-sky-500/20 mt-8">
                <Users className="text-sky-500 w-8 h-8 flex-shrink-0" />
                <p className="text-sm font-medium">
                  We combine innovation, creativity, and reliable technology to build strong, future-ready brands.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="p-8 bg-slate-900/30 rounded-3xl border border-slate-800 hover-lift">
                <Target className="text-sky-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
                <p className="text-sm text-slate-400">
                  To provide high-quality media production and smart digital solutions that help our clients communicate more effectively and operate more efficiently.
                </p>
              </div>

              <div className="p-8 bg-slate-900/30 rounded-3xl border border-slate-800 hover-lift">
                <Eye className="text-sky-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
                <p className="text-sm text-slate-400">
                  To be Eswatini’s most trusted and innovative media and digital solutions partner — recognized for excellence, reliability, and national impact.
                </p>
              </div>

              {/* Additional Value Points */}
              <div className="p-8 bg-slate-900/30 rounded-3xl border border-slate-800 hover-lift flex gap-4">
                <Award className="text-sky-500 w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Proven Excellence</h3>
                  <p className="text-sm text-slate-400">Delivered over 40 successful projects in our first year with 100% client retention.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership Team – Circular with strong hover pop */}
      <section className="py-24 bg-slate-950 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <span className="text-sky-500 font-bold uppercase tracking-widest text-xs">Business Organogram</span>
            <h2 className="text-4xl font-bold text-white mt-3">The Leadership Team</h2>
            <p className="text-slate-400 mt-4 max-w-md mx-auto">
              A passionate team of creatives and technologists dedicated to elevating Eswatini through innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {staff.map((person, i) => (
              <div key={i} className="group cursor-default">
                {/* Circular Photo with Premium Hover Effect */}
                <div className="relative aspect-square w-56 mx-auto mb-6 rounded-full overflow-hidden bg-slate-900 ring-8 ring-offset-8 ring-offset-slate-950 ring-slate-800 shadow-2xl transition-all duration-700 group-hover:ring-sky-500/40 group-hover:scale-110 group-hover:-translate-y-3 group-hover:shadow-3xl hover-lift">
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-sky-400 transition-colors">{person.name}</h3>
                  <p className="text-sky-400 text-xs font-bold uppercase tracking-widest mb-4">{person.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Location – Ngwenya, Eswatini */}
      <section className="py-24 px-6 bg-[#020617]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <MapPin className="text-sky-400 w-8 h-8" />
            <div>
              <h2 className="text-4xl font-bold text-white">Our Homebase</h2>
              <p className="text-sky-400 font-medium">Ngwenya, Hhohho Region, Kingdom of Eswatini</p>
            </div>
          </div>

          <div className="rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.8!2d31.123!3d-26.123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDAwJzAwLjAiUyAzMcKwMDAnMDAuMCJF!5e0!3m2!1sen!2s!4v1700000000000"
              width="100%"
              height="520"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Moovas Media - Ngwenya, Eswatini"
            />
          </div>
          <p className="text-center text-slate-500 text-sm mt-6">
            Located in the heart of Ngwenya, easily accessible and proudly serving the entire Kingdom.
          </p>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto bg-sky-600 p-12 rounded-[3rem] text-center shadow-2xl shadow-sky-900/40">
          <h2 className="text-3xl font-black text-white mb-8 italic">Why Choose Moovas?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            {[
              "Modern & Reliable Digital Systems",
              "Client-focused Service Delivery",
              "High-quality Cinematic Production Standards",
              "One-stop Solution for Media & Digital Transformation",
              "Deep Understanding of the Eswatini Market",
              "Innovative Technology with Local Expertise"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3 text-white font-bold">
                <CheckCircle2 className="w-5 h-5 opacity-70 flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}