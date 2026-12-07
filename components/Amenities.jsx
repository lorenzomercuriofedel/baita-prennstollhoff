'use client';

import { getTranslator } from '@/lib/i18n';
import { AMENITIES } from '@/lib/data';
import { ICON_MAP } from './Icons';
import useReveal from '@/hooks/useReveal';

export default function Amenities({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  return (
    <section id="servizi" className="py-24 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-amber-700 mb-4">
            <div className="w-8 h-px bg-amber-600" />
            <span className="text-xs tracking-[0.3em] uppercase font-medium">{t("Dotazioni")}</span>
            <div className="w-8 h-px bg-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800">
            {t("Servizi della")}{' '}<span className="text-amber-700">{t("struttura")}</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {AMENITIES.map((a, i) => {
            const IconComponent = ICON_MAP[a.icon];
            return (
              <div
                key={i}
                className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-xl border border-stone-100 hover:border-amber-200 transition-all duration-500 cursor-default"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 group-hover:bg-amber-700 group-hover:text-white transition-all duration-500">
                  {IconComponent && <IconComponent />}
                </div>
                <h3 className="font-medium text-stone-800 mb-1 text-sm">{t(a.label)}</h3>
                <p className="text-xs text-stone-500 leading-relaxed">{t(a.desc)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
