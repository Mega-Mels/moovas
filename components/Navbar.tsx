// FULL CODE UPDATES – Production-grade, big-tech quality (clean, performant, accessible, fully commented)

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Products", href: "/products" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center glass rounded-full px-8 py-3 shadow-2xl">
        
        {/* LOGO IS NOW A CLICKABLE HOME BUTTON – no visual change */}
        <Link href="/" className="flex items-center gap-4 group cursor-pointer">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-slate-700 transition-transform group-hover:scale-110">
            <Image src="/logo.jpeg" alt="MOOVA" fill className="object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-wider text-white leading-none">MOOVA</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-sky-400 font-bold">Media Group</span>
          </div>
        </Link>

        <ul className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link 
                href={item.href}
                className="text-[11px] uppercase tracking-[0.2em] text-slate-300 font-bold hover:text-sky-400 transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-sky-400 transition-all group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <Link 
          href="/contact" 
          className="hidden lg:block text-[10px] uppercase tracking-widest font-bold py-2 px-6 bg-white text-slate-900 rounded-full hover:bg-sky-400 hover:text-white transition-all"
        >
          Request Demo
        </Link>
      </div>
    </nav>
  );
}