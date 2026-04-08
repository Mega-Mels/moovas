"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  const [eswatiniTime, setEswatiniTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date().toLocaleTimeString("en-SZ", {
        timeZone: "Africa/Mbabane",
        hour: "2-digit",
        minute: "2-digit",
      });
      setEswatiniTime(now);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#020617] border-t border-slate-900 pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full border border-slate-700">
                <img src="/logo.jpeg" alt="MOOVA" className="object-cover" />
              </div>
              <div>
                <span className="font-bold text-2xl tracking-wider text-white">MOOVA</span>
                <span className="block text-[10px] uppercase tracking-[0.3em] text-sky-400">Media Group</span>
              </div>
            </div>
            <p className="text-slate-400 max-w-xs leading-relaxed">
              Eswatini’s premier creative media and smart digital solutions provider. 
              We deliver cinematic excellence and intelligent systems that drive real business growth.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Navigate</h4>
            <ul className="space-y-3 text-slate-400">
              <li><Link href="/" className="hover:text-sky-400 transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-sky-400 transition">Services</Link></li>
              <li><Link href="/projects" className="hover:text-sky-400 transition">Projects</Link></li>
              <li><Link href="/about" className="hover:text-sky-400 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-sky-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Our Expertise</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Access Control Systems</li>
              <li>Cinematography & Videography</li>
              <li>Digital Marketing</li>
              <li>AI & Custom Software</li>
              <li>Brand Photography</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Get In Touch</h4>
            <div className="space-y-4 text-slate-400 text-sm">
              <p>Ngwenya, Eswatini</p>
              <p>info@moovasmedia.com</p>
              <p>+268 1234 5678</p>
              <div className="pt-4">
                <p className="text-xs text-slate-500">FOLLOW US</p>
                <div className="flex gap-4 mt-2 text-sky-400">
                  <a href="#" className="hover:text-white">Instagram</a>
                  <a href="#" className="hover:text-white">Facebook</a>
                  <a href="#" className="hover:text-white">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-slate-900 text-xs text-slate-500">
          <p>© 2026 Moovas Media Group. All Rights Reserved. | Eswatini</p>
          
          <div className="flex gap-8 mt-6 md:mt-0">
            <span className="font-mono">STATUS: OPERATIONAL</span>
            <span className="font-mono">ESWATINI TIME: {eswatiniTime}</span>
          </div>

          <div className="flex gap-6 mt-6 md:mt-0">
            <Link href="#" className="hover:text-slate-300">Privacy</Link>
            <Link href="#" className="hover:text-slate-300">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}