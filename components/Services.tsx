import { 
  ShieldCheck, 
  Camera, 
  Share2, 
  Cpu, 
  ArrowRight 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Operational Intelligence",
      subtitle: "Systems & Security",
      desc: "Advanced access control, card printing, and smart attendance tracking.",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "from-sky-500/20 to-indigo-500/20",
      span: "md:col-span-2"
    },
    {
      title: "Cinematography",
      subtitle: "Visual Excellence",
      desc: "Premium photography and videography for cinematic brand storytelling.",
      icon: <Camera className="w-6 h-6" />,
      color: "from-purple-500/20 to-pink-500/20",
      span: "md:col-span-1"
    },
    {
      title: "Digital Growth",
      subtitle: "Strategy & Ads",
      desc: "Data-driven social campaigns and targeted online advertising.",
      icon: <Share2 className="w-6 h-6" />,
      color: "from-emerald-500/20 to-teal-500/20",
      span: "md:col-span-1"
    },
    {
      title: "Enterprise Solutions",
      subtitle: "AI & Development",
      desc: "Bespoke software and AI integration for complex business needs.",
      icon: <Cpu className="w-6 h-6" />,
      color: "from-orange-500/20 to-red-500/20",
      span: "md:col-span-2"
    }
  ];

  return (
    <section className="py-32 bg-[#020617] relative">
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-sky-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-sky-400 uppercase tracking-[0.4em] text-[10px] font-bold">Capabilities</span>
            <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tight">
              Integrated <br />
              <span className="text-slate-500 italic">Solutions.</span>
            </h2>
          </div>
          <p className="max-w-xs text-slate-400 text-lg font-medium border-l-2 border-sky-500 pl-6">
            Cinematic art meets technical precision. Built for Eswatini businesses that want to lead.
          </p>
        </div>

        {/* SMALLER, MORE COMPACT TILES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className={`
                ${service.span} group relative p-8 rounded-3xl
                bg-slate-900/40 border border-slate-800 hover-lift
                hover:border-sky-500/50 hover:bg-slate-900
                transition-all duration-700 overflow-hidden
              `}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-10">
                  <div className="p-4 bg-slate-900 rounded-2xl text-sky-400 shadow-inner group-hover:scale-110 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">0{i+1}</span>
                </div>

                <div className="mt-auto">
                  <p className="text-sky-400 text-xs uppercase tracking-[0.3em] font-bold mb-2">{service.subtitle}</p>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:translate-x-2 transition-transform duration-500">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm mb-8 group-hover:text-slate-200 transition-colors">
                    {service.desc}
                  </p>
                  
                  <button className="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest group/btn">
                    Explore 
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}