'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Menu, Close } from './Icons';
import { PROPERTY } from '@/lib/data';

const NAVBAR_LINKS = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#prezzi', label: 'Tariffe' },
  { href: '#cavalli', label: 'Cavalli' },
  { href: '#cosa-fare', label: 'Cosa fare' },
  { href: '#info-utili', label: 'Info utili' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Navbar — sempre visibile su mobile e desktop */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-stone-900/95 backdrop-blur-md shadow-xl py-3 translate-y-0 opacity-100"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt={PROPERTY.name}
              width={56}
              height={56}
              priority
              className="w-14 h-14 object-contain transition-transform group-hover:scale-105 bg-white/80 rounded-full p-0.5 shadow-lg"
            />
            <div>
              <span className="text-white font-serif text-lg tracking-wide">
                {PROPERTY.name.replace('Baita ', '')}
              </span>
              <span className="block text-amber-400/70 text-xs tracking-widest uppercase">
                {PROPERTY.tagline}
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAVBAR_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-stone-300 hover:text-amber-400 text-sm tracking-wide transition-colors duration-300 uppercase"
              >
                {l.label}
              </a>
            ))}
            {/* CTA Prenota Ora disabilitato in attesa del calendario di prenotazione
            <a
              href="#prenota"
              className="ml-4 px-6 py-2.5 bg-amber-700 hover:bg-amber-600 text-white text-sm rounded-lg tracking-wide transition-all duration-300 uppercase font-medium"
            >
              Prenota Ora
            </a>
            */}
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <Close /> : <Menu />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-navigation" className="lg:hidden bg-stone-900/98 backdrop-blur-lg border-t border-stone-700/50 mt-2 animate-fade-in">
            <div className="px-4 py-6 flex flex-col gap-4">
              {NAVBAR_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-stone-300 hover:text-amber-400 text-sm tracking-wide uppercase py-2 border-b border-stone-800"
                >
                  {l.label}
                </a>
              ))}
              {/* CTA Prenota Ora mobile disabilitato in attesa del calendario di prenotazione
              <a
                href="#prenota"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-6 py-3 bg-amber-700 text-white text-sm text-center rounded-lg uppercase font-medium"
              >
                Prenota Ora
              </a>
              */}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
