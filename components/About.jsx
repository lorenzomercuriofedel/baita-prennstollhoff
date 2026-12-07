'use client';

import { getTranslator } from '@/lib/i18n';
import Image from 'next/image';
import { exterior1, fireplace, interior1, garden } from '@/lib/images';
import { ABOUT_TEXT, PROPERTY } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

export default function About({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  return (
    <section id="la-baita" className="pt-10 pb-24 sm:py-24 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="flex items-center gap-3 text-amber-700 mb-4">
              <div className="w-8 h-px bg-amber-600" />
              <span className="text-xs tracking-[0.3em] uppercase font-medium">{t("Tra i boschi di Fierozzo/Vlarotz")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-8 leading-tight">
              {t("La baita")}
            </h2>
            <div className="space-y-5 text-stone-600 leading-relaxed text-lg">
              {ABOUT_TEXT.map((p, i) => (
                <p key={i}>{t(p)}</p>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
              {[
                { num: '365', unit: '/365', label: 'Disponibilità annuale' },
                { num: String(PROPERTY.maxGuests), unit: '', label: 'Ospiti max' },
                { num: String(PROPERTY.bedrooms), unit: '', label: 'Camere' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="text-center p-3 sm:p-4 bg-white rounded-xl shadow-sm border border-stone-100"
                >
                  <div className="text-2xl sm:text-3xl font-serif text-amber-700">
                    {s.num}
                    <span className="text-base sm:text-lg">{s.unit}</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-wide sm:tracking-wider mt-1 leading-tight">
                    {t(s.label)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-end">
            <div className="relative aspect-square w-full max-w-xl">
              <Image
                src={exterior1}
                alt={t("Esterno")}
                fill
                className="rounded-2xl shadow-lg object-cover"
                sizes="40vw"
              />
            </div>
          </div>
                
        </div>
      </div>
    </section>
  );
}
