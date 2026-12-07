'use client';

import { getTranslator } from '@/lib/i18n';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Close, ChevronLeft, ChevronRight } from './Icons';
import { ALBUMS } from '@/lib/images';
import useReveal from '@/hooks/useReveal';

export default function Gallery({ locale }) {
  const t = getTranslator(locale);
  const [openAlbumIdx, setOpenAlbumIdx] = useState(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const ref = useReveal();
  const dialogRef = useRef(null);

  const album = openAlbumIdx !== null ? ALBUMS[openAlbumIdx] : null;
  const photos = album?.images ?? [];

  const openAlbum = (idx) => {
    setOpenAlbumIdx(idx);
    setPhotoIdx(0);
  };

  const closeAlbum = () => setOpenAlbumIdx(null);

  const navigate = useCallback(
    (dir) => {
      if (!photos.length) return;
      setPhotoIdx((prev) => (prev + dir + photos.length) % photos.length);
    },
    [photos.length]
  );

  useEffect(() => {
    if (album === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') closeAlbum();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };

    window.addEventListener('keydown', handleKey);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [album, navigate]);

  return (
    <section id="galleria" className="py-24 bg-stone-900 relative overflow-hidden">
      {/* Soft decorative glow */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] rounded-full bg-amber-400 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] rounded-full bg-amber-600 blur-3xl" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 reveal">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-amber-400 mb-4">
            <div className="w-8 h-px bg-amber-500/50" />
            <span className="text-xs tracking-[0.3em] uppercase">{t("Esplora")}</span>
            <div className="w-8 h-px bg-amber-500/50" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white">
            {locale === 'it' && 'La '}<span className="text-amber-400">{t("Galleria")}</span>
          </h2>
          <p className="mt-4 text-stone-400 max-w-xl mx-auto">
            {t("La baita è ad uso esclusivo. Sfoglia gli album per scoprire gli spazi e la valle in ogni stagione.")}
          </p>
        </div>

        {/* Albums grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {ALBUMS.map((a, i) => {
            const cover = a.images[0];
            return (
              <button
                key={a.slug}
                type="button"
                onClick={() => openAlbum(i)}
                className="group relative overflow-hidden rounded-2xl bg-stone-800 border border-white/5 text-left focus:outline-none focus:ring-2 focus:ring-amber-400 transition-shadow hover:shadow-2xl hover:shadow-amber-900/30"
                aria-label={`${t("Apri album")} ${t(a.title)} — ${a.images.length} ${t("foto")}`}
              >
                <div className="relative w-full aspect-[4/5]">
                  <Image
                    src={cover.src}
                    alt={t(a.title)}
                    fill
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-stone-950/0" />
                  <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/20 transition-colors duration-500" />

                  {/* Count badge */}
                  <div className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-stone-950/60 backdrop-blur-sm border border-white/10 px-3 py-1.5 text-xs text-white/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    {a.images.length}{' '}{t("foto")}
                  </div>

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <h3 className="font-serif text-white text-2xl">{t(a.title)}</h3>
                    <p className="text-stone-300/90 mt-2 leading-relaxed text-sm">
                      {t(a.description)}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 text-amber-400 text-xs uppercase tracking-[0.2em] opacity-90 transition-all duration-500 group-hover:gap-3">
                      {t("Apri album")}
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox slider */}
      {album && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeAlbum}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          ref={dialogRef}
        >
          {/* Top bar */}
          <div
            className="absolute top-0 inset-x-0 z-50 flex items-center justify-between px-6 py-5 bg-gradient-to-b from-black/60 to-transparent"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-white">
              <h3 id="gallery-lightbox-title" className="font-serif text-lg md:text-xl">
                {t(album.title)}
              </h3>
              <p className="text-white/60 text-xs mt-0.5">
                {photoIdx + 1} / {photos.length}
              </p>
            </div>
            <button
              type="button"
              className="text-white/70 hover:text-white p-2 -mr-2"
              onClick={closeAlbum}
              aria-label={t("Chiudi")}
            >
              <Close />
            </button>
          </div>

          {/* Prev / next */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-2 md:left-6 text-white/60 hover:text-white z-50 p-3 rounded-full hover:bg-white/10 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(-1);
                }}
                aria-label={t("Precedente")}
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                className="absolute right-2 md:right-6 text-white/60 hover:text-white z-50 p-3 rounded-full hover:bg-white/10 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(1);
                }}
                aria-label={t("Successiva")}
              >
                <ChevronRight />
              </button>
            </>
          )}

          <img
            src={photos[photoIdx].src}
            alt={t(album.title)}
            className="max-w-full max-h-[85vh] object-contain rounded-lg select-none"
            onClick={(e) => e.stopPropagation()}
            decoding="async"
          />

          {/* Thumbnail strip */}
          {photos.length > 1 && (
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex gap-2 px-3 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                {photos.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`relative shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-md overflow-hidden border transition-all ${
                      idx === photoIdx
                        ? 'border-amber-400 ring-2 ring-amber-400/40 scale-105'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`${t("Vai alla foto")} ${idx + 1}`}
                  >
                    <img
                      src={p.src}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
