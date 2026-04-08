import Image from 'next/image';

export default function Team() {
  const team = [
    { name: "Banele Sydney Mngometulu", role: "Director", photo: "/images/team/banele-sydney-mngometulu.jpg" },
    { name: "Andile Nkhosinathi Dlamini", role: "Head of Human Capital", photo: "/images/team/andile-nkhosinathi-dlamini.jpg" },
    { name: "Takhona Dlamini", role: "Head of Finance & Accounts", photo: "/images/team/takhona-dlamini.jpg" },
    { name: "Melusi Ngwenya", role: "Head of Business Development", photo: "/images/team/melusi-ngwenya.jpg" },
    { name: "Qobolwakhe Shongwe", role: "Head of Graphics", photo: "/images/team/qobolwakhe-shongwe.jpg" },
    { name: "Mthobisi Suarez Shiba", role: "Head of Photography", photo: "/images/team/mthobisi-suarez-shiba.jpg" },
    { name: "Saneliso Joseph Surtee", role: "Head of Videography", photo: "/images/team/saneliso-joseph-surtee.jpg" },
    { name: "Meluleki M Gama", role: "Head of Systems & Development", photo: "/images/team/meluleki-m-gama.jpg" },
  ];

  return (
    <section className="py-32 bg-[#050505] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <span className="text-zinc-500 uppercase tracking-[0.4em] text-[10px] font-bold italic">The Collective</span>
            <h2 className="text-5xl md:text-7xl font-extralight tracking-tight text-white leading-[0.9]">
              Leadership <br />
              <span className="font-medium text-zinc-400">at Moovas.</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-sm text-lg font-light leading-relaxed">
            A specialized group of creators and technologists driving digital infrastructure in Eswatini.
          </p>
        </div>

        {/* Circular Team Grid with Pop-up Hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {team.map((member, index) => (
            <div key={index} className="group cursor-default">
              {/* Circular Photo Container with Blend */}
              <div className="relative w-56 h-56 mx-auto mb-6 rounded-full overflow-hidden bg-zinc-900 ring-8 ring-offset-8 ring-offset-[#050505] ring-slate-800 shadow-2xl transition-all duration-700 group-hover:ring-sky-500/40 group-hover:scale-110 group-hover:-translate-y-3 group-hover:shadow-3xl">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                {/* Subtle texture overlay for premium feel */}
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />
              </div>

              {/* Text Content */}
              <div className="space-y-1 text-center">
                <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-white group-hover:text-sky-400 transition-colors">
                  {member.name}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <span className="h-px w-4 bg-zinc-800" />
                  <p className="text-xs uppercase tracking-widest text-zinc-500 italic font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}