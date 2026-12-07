'use client';

import { getTranslator } from '@/lib/i18n';
import { useEffect, useRef, useState } from 'react';
import { Clock, MapPin, Mountain, Users } from './Icons';
import { ARRIVAL_TEXT, NCC_SERVICE, PROPERTY, USEFUL_INFO, WINTER_TEXT } from '@/lib/data';
import { winter } from '@/lib/images';
import useReveal from '@/hooks/useReveal';

const ICONS = [Clock, Users, MapPin];

export default function InfoSection({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();
  const mapRef = useRef(null);
  const [loadMap, setLoadMap] = useState(false);

  useEffect(() => {
    const node = mapRef.current;
    if (!node || loadMap) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [loadMap]);

  return (
    <section id="info-utili" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-amber-700 mb-4">
            <div className="w-8 h-px bg-amber-600" />
            <span className="text-xs tracking-[0.3em] uppercase font-medium">{t("Info utili")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 leading-tight">
            {t("Regole, arrivo e")}{' '}<span className="text-amber-700">{t("dati pratici")}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-600">
            {t("Quello che serve sapere prima di partire: regole della baita, come arrivare e codici ufficiali della struttura.")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {USEFUL_INFO.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];

            return (
              <article key={item.title} className="rounded-2xl border border-stone-200 bg-stone-50 p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <Icon />
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
                  {t(item.title)}
                </p>
                <p className="mt-2 text-xl font-serif text-stone-900">{t(item.value)}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{t(item.description)}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-stone-900 p-8 text-stone-200 shadow-xl md:p-10">
            <div className="flex items-center gap-3 text-amber-300">
              <Mountain />
              <span className="text-xs font-medium uppercase tracking-[0.3em]">{t("Come arrivare")}</span>
            </div>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-300">
              {ARRIVAL_TEXT.map((paragraph) => (
                <p key={paragraph}>{t(paragraph)}</p>
              ))}
              <p className="mt-2 border-t border-stone-700 pt-4 text-stone-400">
                {t(NCC_SERVICE.text)}{' '}
                <a
                  href={`tel:${NCC_SERVICE.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-1 font-medium text-amber-400 hover:text-amber-300 transition-colors"
                >
                  {NCC_SERVICE.phonePretty}
                </a>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 md:p-10">
            <div className="flex items-center gap-3 text-amber-800">
              <MapPin />
              <span className="text-xs font-medium uppercase tracking-[0.3em]">{t("Dati struttura")}</span>
            </div>
            <dl className="mt-6 space-y-4 text-sm text-stone-700">
              <div className="flex items-start justify-between gap-4 border-b border-amber-100 pb-3">
                <dt className="text-stone-500">{t("Regione turistica")}</dt>
                <dd className="text-right font-medium">{t(PROPERTY.region)}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-amber-100 pb-3">
                <dt className="text-stone-500">{t("Codici struttura")}</dt>
                <dd className="text-right font-medium">CIPAT {PROPERTY.cipat}<br />CIN {PROPERTY.cin}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-amber-100 pb-3">
                <dt className="text-stone-500">{t("Referente")}</dt>
                <dd className="text-right font-medium">{PROPERTY.owner}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-stone-500">{t("Telefono")}</dt>
                <dd className="text-right font-medium">{PROPERTY.phone}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Map */}
        <div ref={mapRef} className="mt-10 rounded-2xl overflow-hidden shadow-xl h-80 bg-stone-200">
          {loadMap ? (
            <iframe
              src={PROPERTY.mapEmbed}
              className="w-full h-full border-0"
              title={t("Mappa posizione Baita Prennstoll Hoff")}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_top,_rgba(217,119,6,0.18),_transparent_55%),linear-gradient(180deg,#f5f5f4_0%,#e7e5e4_100%)] px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 text-amber-700 shadow-sm">
                <MapPin />
              </div>
              <div>
                <p className="font-medium text-stone-800">{t("Mappa caricata solo quando serve")}</p>
                <p className="mt-2 max-w-md text-sm text-stone-600">
                  {t("Riduciamo le richieste iniziali per migliorare il caricamento della pagina.")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLoadMap(true)}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
              >
                {t("Carica la mappa")}
              </button>
            </div>
          )}
        </div>

        {/* Winter banner */}
        <div className="mt-10 bg-stone-800 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-serif text-white mb-4">{t("Periodo invernale")}</h3>
              <div className="space-y-4 text-stone-300 leading-relaxed">
                {WINTER_TEXT.map((paragraph) => (
                  <p key={paragraph}>{t(paragraph)}</p>
                ))}
              </div>
            </div>
            <div>
              <img
                src={winter}
                alt={t("Inverno alla baita")}
                className="rounded-xl w-full h-48 object-cover"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 40vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}