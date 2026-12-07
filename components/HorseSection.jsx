'use client';

import { getTranslator } from '@/lib/i18n';
import { Horse } from './Icons';
import { stableImage } from '@/lib/images';
import { HORSE_TEXT } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

export default function HorseSection({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  return (
    <section id="cavalli" className="py-24 bg-amber-800 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-20">
        <img
          src={stableImage}
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          sizes="100vw"
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 reveal">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="flex items-center gap-3 text-amber-300 mb-4">
              <div className="w-8 h-px bg-amber-400/50" />
              <span className="text-xs tracking-[0.3em] uppercase">{t("Ospiti con cavallo")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              {t("Box attrezzati")}<br />
              <span className="text-amber-300">{t("per equini")}</span>
            </h2>
            <p className="text-amber-100/90 text-lg leading-relaxed mb-8">{t(HORSE_TEXT)}</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '4', label: 'Box attrezzati' },
                { num: '3×3m', label: 'Dimensione box' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-5 text-center border border-white/10"
                >
                  <div className="text-3xl font-serif text-white">{s.num}</div>
                  <div className="text-amber-200/80 text-xs uppercase tracking-wider mt-1">
                    {t(s.label)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src={stableImage}
              alt={t("Area box cavalli")}
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <Horse />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
