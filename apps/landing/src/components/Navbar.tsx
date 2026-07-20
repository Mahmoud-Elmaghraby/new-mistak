"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-700 bg-navy-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <a href="#" className="flex items-center">
          <Image
            src="/logo-mark.png"
            alt="New Mistak"
            width={256}
            height={40}
            className="h-9 w-auto object-contain"
            priority
          />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-200">
          <a href="#instructor" className="hover:text-amber transition-colors">عن المدرب</a>
          <a href="#about" className="hover:text-amber transition-colors">ليه إحنا</a>
          <a href="#path" className="hover:text-amber transition-colors">المسار التعليمي</a>
        </nav>

        <div className="flex items-center gap-3">
          
            <a
            href="#booking"
            className="px-5 py-2.5 rounded-lg bg-amber hover:bg-amber-dark transition-colors font-bold text-navy-950 font-mono text-sm"
          >
            احجز_مكانك()
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-navy-700 text-gray-200"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-navy-700 px-6 py-4 flex flex-col gap-4 text-sm text-gray-200 bg-navy-950">
          <a href="#instructor" onClick={() => setMenuOpen(false)} className="hover:text-amber transition-colors">عن المدرب</a>
          <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-amber transition-colors">ليه إحنا</a>
          <a href="#path" onClick={() => setMenuOpen(false)} className="hover:text-amber transition-colors">المسار التعليمي</a>
        </nav>
      )}
    </header>
  );
}
