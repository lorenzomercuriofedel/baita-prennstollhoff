'use client';

import { getTranslator } from '@/lib/i18n';
import { MapPin } from './Icons';
import { DISTANCES } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

export default function Location({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  return (
    <section id="posizione" className="py-24 bg-stone-100">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-amber-700 mb-4">
            <div className="w-8 h-px bg-amber-600" />
            <span className="text-xs tracking-[0.3em] uppercase font-medium">{t("Cosa vedere")}</span>
            <div className="w-8 h-px bg-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800">
            {t("Tra il")}{' '}<span className="text-amber-700">{t("Lagorai")}</span>{' '}{t("e i")}{' '}<span className="text-amber-700">{t("laghi")}</span>
          </h2>
          <p className="text-stone-500 mt-4 max-w-xl mx-auto">
            {t("A 7 km da Fierozzo S. Felice, nel silenzio della montagna.")}
          </p>
        </div>

        {/* Distance cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DISTANCES.map((d, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-lg transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <MapPin />
              </div>
              <div className="text-2xl font-serif text-amber-700 mb-1">{d.km}</div>
              <h3 className="font-medium text-stone-800 mb-1">{t(d.place)}</h3>
              <p className="text-sm text-stone-500">{t(d.desc)}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
