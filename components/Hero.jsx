'use client';

import { getTranslator } from '@/lib/i18n';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
// Static import: Next conosce le dimensioni e genera un blurDataURL,
// così al primo caricamento (no cache) si vede subito il placeholder sfocato
// invece dello sfondo nero mentre l'immagine ottimizzata viene servita.
import heroDesktop from '@/public/images/esterno/baita_esterno_1.jpeg';
import { PROPERTY } from '@/lib/data';

const HERO_VIDEO = '/videos/HeroPrenstollHoff_edited.mp4';
const VIDEO_MIN_DELAY_MS = 2000;

export default function Hero({ locale }) {
  const t = getTranslator(locale);
  const videoRef = useRef(null);
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Con Risparmio dati attivo non scarichiamo il video: resta il poster.
    if (navigator.connection?.saveData) return;

    video.muted = true;
    video.src = HERO_VIDEO;
    const timer = setTimeout(() => {
      // La richiesta avvia anche il caricamento se Safari ha ignorato il preload.
      video.play().catch(() => {
        // Il poster resta visibile se il browser blocca la riproduzione.
      });
    }, VIDEO_MIN_DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-stone-50 pt-20 sm:pt-0 sm:min-h-[680px] sm:bg-stone-950">
      {/* Media block — parte sotto la navbar fissa (h ~80px) per non essere coperto.
          Mobile: blocco in flusso (altezza ridotta), desktop: assoluto a coprire la sezione sotto la navbar */}
      <div className="relative h-[52vh] min-h-[400px] w-full overflow-hidden bg-stone-950 sm:absolute sm:inset-x-0 sm:bottom-0 sm:top-20 sm:h-auto sm:min-h-0">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setVideoVisible(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <Image
          src={heroDesktop}
          alt={PROPERTY.name}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${videoVisible ? 'opacity-0' : 'opacity-100'}`}
        />

        {/* Desktop-only: overlay morbido a coprire l'intero video */}
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-stone-950/55 via-stone-950/10 to-stone-950/40" />
      </div>

      {/* Content section — su desktop ancorata in basso al centro sopra il video */}
      <div className="relative z-10 px-4 pt-6 pb-4 text-center sm:absolute sm:inset-0 sm:mx-auto sm:flex sm:max-w-7xl sm:items-end sm:justify-center sm:p-0 sm:pb-16">
        {/* Mobile: solo sottotitolo + bottoni (pill+titolo già nel video) */}
        <div className="mx-auto w-full max-w-md sm:hidden">
          <p className="text-balance mx-auto max-w-[22rem] text-[0.95rem] leading-relaxed text-stone-600">
            {t(PROPERTY.subtitle)}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="#la-baita"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-700 px-7 py-3 text-sm font-medium uppercase tracking-wide text-white shadow-lg shadow-amber-950/20 transition-all duration-300 hover:bg-amber-600"
              aria-label={t("Vai alla sezione La Baita")}
            >
              {t("Scopri la Baita")}
            </a>
            <a
              href="#contatti"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-stone-300 bg-white px-7 py-3 text-sm font-medium uppercase tracking-wide text-stone-800 transition-all duration-300 hover:border-amber-600 hover:text-amber-700"
              aria-label={t("Vai alla sezione Contatti")}
            >
              {t("Prenota il tuo soggiorno")}
            </a>
          </div>
        </div>

        {/* Desktop: solo sottotitolo + bottoni sovrapposti al video (niente logo/pill) */}
        <div className="hidden sm:block mx-auto w-full max-w-4xl">
          <p className="text-balance mx-auto max-w-2xl text-xl font-semibold leading-relaxed text-stone-100/95 [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
            {t(PROPERTY.subtitle)}
          </p>

          <div className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="#la-baita"
              className="inline-flex min-h-14 items-center justify-center rounded-xl bg-amber-700 px-8 py-4 text-sm font-medium uppercase tracking-wide text-white shadow-lg shadow-amber-950/30 transition-all duration-300 hover:bg-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              aria-label={t("Vai alla sezione La Baita")}
            >
              {t("Scopri la Baita")}
            </a>
            <a
              href="#contatti"
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/45 bg-white/10 px-8 py-4 text-sm font-medium uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:border-amber-300 hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              aria-label={t("Vai alla sezione Contatti")}
            >
              {t("Prenota il tuo soggiorno")}
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
