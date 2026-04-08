import Image from "next/image";

export default function Clients() {
  const clients = [
    { name: "Lush Haircare", logo: "/images/clients/lush-haircare.png" },
    { name: "Reliance Investments", logo: "/images/clients/reliance-investments.png" },
    { name: "Drive Eswatini", logo: "/images/clients/drive-eswatini.png" },
    { name: "Kia Ora Eswatini", logo: "/images/clients/kia-ora-eswatini.png" },
    { name: "Manzini Wanderers FC", logo: "/images/clients/manzini-wanderers-fc.png" },
    { name: "Instacash Eswatini", logo: "/images/clients/instacash-eswatini.png" },
  ];

  return (
    <section className="py-24 bg-slate-950 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-slate-500 uppercase tracking-[0.4em] text-[10px] font-bold text-center mb-16">Trusted By</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {clients.map((client, i) => (
            <div key={i} className="relative h-12 w-32 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <Image src={client.logo} alt={client.name} fill className="object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}