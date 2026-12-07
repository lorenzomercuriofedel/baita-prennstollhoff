'use client';

import { getTranslator } from '@/lib/i18n';
import useReveal from '@/hooks/useReveal';

const PRICES = [
  {
    label: 'Weekend',
    sublabel: 'Weekend · Wochenende',
    min: 395,
    max: 730,
  },
  {
    label: 'Settimana',
    sublabel: 'Week · Woche',
    min: 825,
    max: 1905,
  },
];

export default function Pricing({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  return (
    <section id="prezzi" className="bg-white">
      {/* Wave from Gallery (stone-900) → stone-50 */}
      {/* <div className="overflow-hidden leading-none bg-stone-900 -mt-px">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-16 md:h-20 block translate-y-px">
          <path
            d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z"
            fill="#ffffff"
          />
        </svg>
      </div> */}

      <div ref={ref} className="max-w-4xl mx-auto px-4 py-16 reveal">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.35em] uppercase text-amber-700 font-medium mb-3">{t("Prezzi")}</p>
          <h2 className="text-5xl md:text-6xl font-serif text-stone-800">{t("Tariffe")}</h2>
          <div className="mx-auto mt-4 w-12 h-px bg-amber-600" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PRICES.map((p) => (
            <div
              key={p.label}
              className="rounded-2xl p-8 flex flex-col gap-6 relative overflow-hidden"
              style={{ boxShadow: '0 8px 32px rgba(100,70,30,0.22)' }}
            >
              {/* texture legno chiaro */}
              <img
                src="/images/legno_chiaro.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* velatura scura per contrasto testo */}
              <div className="absolute inset-0 bg-black/40 rounded-2xl" />
              {/* shine credit-card */}
              <div className="absolute inset-0 rounded-2xl" style={{
                background: 'linear-gradient(160deg, rgba(255,255,245,0.10) 0%, transparent 60%)',
              }} />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.28em] mb-1 text-white/80 font-medium">{locale === 'it' && p.sublabel}</p>
                <h3 className="text-2xl font-serif text-white">{t(p.label)}</h3>
              </div>
              <div className="relative flex items-end gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wider mb-1 text-stone-300">min</p>
                  <span className="text-4xl font-serif text-amber-300">{p.min}€</span>
                </div>
                <span className="mb-2 text-stone-400">–</span>
                <div>
                  <p className="text-xs uppercase tracking-wider mb-1 text-stone-300">max</p>
                  <span className="text-4xl font-serif text-white">{p.max}€</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 mx-auto text-center text-sm text-stone-600 leading-relaxed max-w-lg">
          {t("* I prezzi per il mese di Agosto, Natale e Capodanno vanno richiesti al proprietario della baita. La tabella dei prezzi qui formulata non ha validità per i citati periodi.")}
        </p>
      </div>
    </section>
  );
}
