"use client";

import { useState } from "react";
import Image from "next/image";

const NAV_LINKS = [
  { href: "#instructor", label: "عن المدرب" },
  { href: "#about",      label: "ليه إحنا" },
  { href: "#path",       label: "المسار التعليمي" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy-950/85 backdrop-blur-lg border-b border-white/10">
      <div className="flex items-center justify-between px-6 md:px-[6vw] h-16 md:h-20">

        {/* Logo */}
        <a href="#" className="flex items-center shrink-0">
          <Image
            src="/logo-mark.png"
            alt="New Mistak"
            width={260}
            height={40}
            className="h-9 md:h-10 w-auto object-contain"
            priority
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="navlink text-gray-200 text-base font-semibold tracking-wide hover:text-amber transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          {/* Desktop CTA */}
          <a
            href="#booking"
            className="hidden md:flex items-center gap-2 bg-gradient-to-br from-amber-light to-amber text-navy-950 font-extrabold px-6 py-3 rounded-xl font-mono text-base shadow-[0_10px_28px_-8px_rgba(245,166,35,0.65)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(245,166,35,0.75)] transition-all duration-200"
          >
            احجز_مكانك()
          </a>

          {/* Mobile CTA (compact) */}
          <a
            href="#booking"
            className="md:hidden flex items-center bg-gradient-to-br from-amber-light to-amber text-navy-950 font-extrabold px-4 py-2.5 rounded-lg font-mono text-sm shadow-[0_8px_20px_-8px_rgba(245,166,35,0.6)]"
          >
            احجز()
          </a>

          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-gray-200 hover:border-amber/40 hover:text-amber transition-colors duration-200"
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

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="md:hidden border-t border-white/10 bg-navy-950/95 backdrop-blur-lg px-6 py-5 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 text-gray-200 text-base font-semibold py-3 border-b border-white/5 last:border-0 hover:text-amber transition-colors duration-200"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber/60 shrink-0" />
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
