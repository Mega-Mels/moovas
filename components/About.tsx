import Image from "next/image";

export default function About() {
  return (
    <section className="py-32 px-6 bg-[#020617]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <Image
            src="/images/about/about-team.jpg"
            alt="Moovas Media Team"
            width={800}
            height={600}
            className="rounded-3xl border border-slate-800 shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 p-8 bg-slate-900 border border-slate-800 rounded-3xl hidden md:block shadow-xl">
            <p className="text-sky-400 text-3xl font-black">2026</p>
            <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">Moovas Eswatini</p>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-5xl font-bold text-white tracking-tight">
            Who is <span className="text-sky-500">Moovas Media?</span>
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-medium">
            We are a hybrid creative and technology agency. We don’t just capture visuals; 
            we build the digital systems that help organizations scale. From cinematic campaigns 
            to smart attendance and access control systems, we provide total digital solutions.
          </p>
          <div className="grid grid-cols-2 gap-8 border-t border-slate-800 pt-8">
            <div>
              <p className="text-white font-bold uppercase text-xs tracking-widest mb-1">Media</p>
              <p className="text-sm text-slate-400">Cinematography & Brand Content</p>
            </div>
            <div>
              <p className="text-white font-bold uppercase text-xs tracking-widest mb-1">Systems</p>
              <p className="text-sm text-slate-400">Access Control & AI Solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}