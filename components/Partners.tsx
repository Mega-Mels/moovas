import Image from "next/image";

export default function Partners() {
  const partners = [
    { name: "Lush Haircare", logo: "/images/clients/lush-haircare.png" },
    { name: "Reliance Investments", logo: "/images/clients/reliance-investments.png" },
    { name: "Drive Eswatini", logo: "/images/clients/drive-eswatini.png" },
    { name: "Kia Ora Eswatini", logo: "/images/clients/kia-ora-eswatini.png" },
    { name: "Manzini Wanderers FC", logo: "/images/clients/manzini-wanderers-fc.png" },
    { name: "Instacash Eswatini", logo: "/images/clients/instacash-eswatini.png" },
  ];

  return (
    <section className="py-32 bg-[#020617] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-600/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-sky-400 uppercase tracking-[0.3em] text-xs font-bold">Trusted Network</span>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Partnering with <br />
            <span className="text-slate-500 italic">Eswatini’s Industry Leaders</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, i) => (
            <div
              key={i}
              className="group relative h-40 flex items-center justify-center bg-slate-900/40 border border-slate-800 rounded-3xl hover-lift hover:border-sky-500/50 hover:bg-slate-900/80 transition-all duration-700"
            >
              <div className="relative h-20 w-3/4 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                <Image 
                  src={partner.logo} 
                  alt={partner.name} 
                  fill 
                  className="object-contain" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}