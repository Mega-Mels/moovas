import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero/hero-main.jpg"
        alt="Moovas Media"
        fill
        className="object-cover opacity-40"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-[#020617]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="max-w-4xl space-y-8">
          {/* Staggered pop-in elements */}
          <span
            className="text-sky-400 uppercase tracking-[0.4em] text-xs font-bold block animate-pop-in"
            style={{ animationDelay: "100ms" }}
          >
            Eswatini • Established 2026
          </span>

          <h1
            className="text-6xl md:text-8xl font-black tracking-tight text-white leading-[0.9] animate-pop-in"
            style={{ animationDelay: "300ms" }}
          >
            CREATIVE <span className="text-slate-400">MEDIA.</span>
            <br />
            SMART <span className="text-sky-500 italic">DIGITAL.</span>
          </h1>

          <p
            className="text-xl text-slate-200 max-w-2xl leading-relaxed font-medium animate-pop-in"
            style={{ animationDelay: "500ms" }}
          >
            We fuse cinematic storytelling with digital intelligence to build
            infrastructure that moves organizations forward.
          </p>

          <div
            className="flex gap-6 animate-pop-in"
            style={{ animationDelay: "700ms" }}
          >
            <a
              href="/services"
              className="px-10 py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl transition-all active:scale-95"
            >
              Our Services
            </a>
            <a
              href="/contact"
              className="px-10 py-4 border-2 border-slate-700 hover:border-white text-white font-bold rounded-xl transition-all active:scale-95"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}