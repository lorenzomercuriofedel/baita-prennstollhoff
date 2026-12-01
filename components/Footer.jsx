import Link from 'next/link';
import { PROPERTY, NAV_LINKS } from '@/lib/data';
import { Facebook, Instagram } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Tipica baita di alta montagna a 1.600 metri, in Valle dei Mòcheni.
              Legno, pietra e scandole fatte a mano — e il silenzio del bosco intorno.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/share/1EC4M6xvf5"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-amber-700 text-white flex items-center justify-center leading-[0] shadow-lg shadow-amber-700/40 ring-2 ring-amber-600/60 hover:bg-amber-600 hover:shadow-amber-600/60 transition-all duration-300"
              >
                <Facebook className="w-5 h-5 block" />
              </a>
              <a
                href="https://www.instagram.com/prennstollhoff"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-amber-700 text-white flex items-center justify-center leading-[0] shadow-lg shadow-amber-700/40 ring-2 ring-amber-600/60 hover:bg-amber-600 hover:shadow-amber-600/60 transition-all duration-300"
              >
                <Instagram className="w-5 h-5 block" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
              Link Rapidi
            </h4>
            <div className="space-y-2">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block text-stone-400 hover:text-amber-400 text-sm transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium mb-4 text-sm uppercase tracking-wider">
              Contatti
            </h4>
            <div className="space-y-3 text-stone-400 text-sm">
              <p>Fierozzo | Prennstoll</p>
              <p>38050 Trento</p>
              <p>{PROPERTY.phone}</p>
              <p>CIPAT {PROPERTY.cipat}</p>
              <p>CIN {PROPERTY.cin}</p>

            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-xs">
            © {year} {PROPERTY.name}. Tutti i diritti riservati.
          </p>
          <nav aria-label="Informative legali" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-stone-300">
            <Link href="/privacy-policy" className="hover:text-amber-400">Privacy Policy</Link>
            <Link href="/cookie-policy" className="hover:text-amber-400">Cookie Policy</Link>
          </nav>
        </div>

        <div className="mt-6 pt-6 border-t border-stone-800/50 flex items-center justify-center gap-1.5 text-stone-500 text-xs">
          <span>Credits: Lorenzo Mercurio Fedel, Mirko Bosetti</span>
        </div>
      </div>
    </footer>
  );
}
