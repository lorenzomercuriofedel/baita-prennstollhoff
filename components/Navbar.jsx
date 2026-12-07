'use client';

import { getTranslator, languages, localePath } from '@/lib/i18n';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, Close } from './Icons';
import { PROPERTY } from '@/lib/data';

const NAVBAR_LINKS = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#prezzi', label: 'Tariffe' },
  { href: '#cavalli', label: 'Cavalli' },
  { href: '#cosa-fare', label: 'Cosa fare' },
  { href: '#info-utili', label: 'Info utili' },
  { href: '#contatti', label: 'Contatti' },
];

export default function Navbar({ locale }) {
  const t = getTranslator(locale);
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentLanguage = languages.find(({ code }) => code === locale);

  return (
    <>
      {/* Navbar — sempre visibile su mobile e desktop */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-stone-900/95 backdrop-blur-md shadow-xl py-3 translate-y-0 opacity-100"
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-2">
          {/* Logo */}
          <a href="#" className="flex min-w-0 items-center gap-2 group sm:gap-3">
            <Image
              src="/logo.png"
              alt={PROPERTY.name}
              width={56}
              height={56}
              priority
              className="w-14 h-14 shrink-0 object-contain transition-transform group-hover:scale-105 bg-white/80 rounded-full p-0.5 shadow-lg"
            />
            <div>
              <span className="text-white font-serif text-base tracking-wide sm:text-lg">
                {PROPERTY.name.replace('Baita ', '')}
              </span>
              <span className="block text-amber-400/70 text-[0.625rem] tracking-wide uppercase sm:text-xs sm:tracking-widest">
                {t(PROPERTY.tagline)}
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden xl:ml-auto xl:flex items-center gap-5">
            {NAVBAR_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-stone-300 hover:text-amber-400 text-sm tracking-wide transition-colors duration-300 uppercase"
              >
                {t(l.label)}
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

          <div className="flex shrink-0 items-center">
            <details key={locale} className="relative">
              <summary
                aria-label={`${t('Lingua')}: ${currentLanguage.label}`}
                className="grid min-h-11 min-w-10 cursor-pointer list-none place-items-center rounded [&::-webkit-details-marker]:hidden"
              >
                <Image src={currentLanguage.flag} alt="" width={24} height={16} unoptimized className="h-4 w-6 object-contain" />
              </summary>
              <ul className="absolute right-0 top-full z-10 mt-2 min-w-32 rounded-lg bg-stone-900 p-1 shadow-xl">
                {languages.map(({ code, label, flag }) => (
                  <li key={code}>
                    <Link
                      href={localePath(code)}
                      hrefLang={code}
                      lang={code}
                      aria-current={code === locale ? 'page' : undefined}
                      onClick={(event) => {
                        event.currentTarget.closest('details').open = false;
                        setMobileOpen(false);
                      }}
                      className="flex min-h-11 items-center gap-2 rounded px-2 text-sm text-stone-100 hover:bg-stone-700 aria-[current=page]:bg-stone-800"
                    >
                      <Image src={flag} alt="" width={24} height={16} unoptimized className="h-4 w-6 shrink-0 object-contain" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            <button
              className="xl:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={t("Menu")}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div id="mobile-navigation" className="xl:hidden bg-stone-900/98 backdrop-blur-lg border-t border-stone-700/50 mt-2 animate-fade-in">
            <div className="px-4 py-6 flex flex-col gap-4">
              {NAVBAR_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-stone-300 hover:text-amber-400 text-sm tracking-wide uppercase py-2 border-b border-stone-800"
                >
                  {t(l.label)}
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
