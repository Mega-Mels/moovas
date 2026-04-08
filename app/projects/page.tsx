import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  const projects = [
    { title: "Eswatini College Access Control", desc: "Full campus smart entry system + ID printing", year: "2026" },
    { title: "Manzini Wanderers FC Campaign", desc: "Cinematic season highlight reel & social assets", year: "2026" },
    { title: "Instacash Digital Overhaul", desc: "Brand video series + AI dashboard", year: "2026" },
  ];

  return (
    <main className="bg-[#020617] min-h-screen text-slate-200">
      <Navbar />
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-6xl font-black text-white text-center">Featured Projects</h1>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {projects.map((p, i) => (
              <div key={i} className="group hover-lift bg-slate-900/40 border border-slate-800 rounded-3xl p-8">
                <div className="h-2 w-12 bg-sky-400 rounded mb-6"></div>
                <h3 className="text-2xl font-bold text-white group-hover:text-sky-400 transition-colors">{p.title}</h3>
                <p className="text-slate-400 mt-3">{p.desc}</p>
                <p className="text-xs font-mono text-slate-500 mt-8">{p.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}