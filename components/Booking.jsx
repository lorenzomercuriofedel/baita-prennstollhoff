'use client';

import useReveal from '@/hooks/useReveal';

const WIDGET_URL = 'https://booking.rhaeticon.it/widget/prennstoll-hof';

export default function Booking() {
  const ref = useReveal();

  return (
    <section id="prenota" className="py-24 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 text-amber-700 mb-4">
            <div className="w-8 h-px bg-amber-600" />
            <span className="text-xs tracking-[0.3em] uppercase font-medium">Disponibilità</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 leading-tight">
            Verifica le date e <span className="text-amber-700">prenota</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-stone-600">
            Controlla la disponibilità della baita e completa la prenotazione in pochi minuti.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-stone-200 shadow-sm bg-white">
          <iframe
            src={WIDGET_URL}
            title="Calendario disponibilità Prennstoll Hoff"
            className="w-full"
            style={{ height: '600px', border: 'none' }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
