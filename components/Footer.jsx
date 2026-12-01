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
        </div>

        <div className="mt-6 pt-6 border-t border-stone-800/50 flex items-center justify-center gap-1.5 text-stone-500 text-xs">
          <span>Fatto con</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-red-500 shrink-0" aria-hidden="true">
            <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
          </svg>
          <span>da&nbsp;<a href="https://rhaeticon.it" target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:text-amber-400 transition-colors">Rhaeticon</a>&nbsp;—&nbsp;la web agency delle Dolomiti</span>
        </div>
      </div>
    </footer>
  );
}
