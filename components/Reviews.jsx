'use client';

import { Star } from './Icons';
import { REVIEWS } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

export default function Reviews() {
  const ref = useReveal();

  return (
    <section id="recensioni" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 text-amber-700 mb-4">
            <div className="w-8 h-px bg-amber-600" />
            <span className="text-xs tracking-[0.3em] uppercase font-medium">Recensioni verificate</span>
            <div className="w-8 h-px bg-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800">
            Cosa dicono della <span className="text-amber-700">baita</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              className="bg-stone-50 rounded-2xl p-8 border border-stone-100 hover:shadow-xl transition-all duration-500"
            >
              <div className="flex gap-1 text-amber-500 mb-4">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} />
                ))}
              </div>
              <p className="text-stone-600 leading-relaxed mb-6 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-serif text-lg">
                  {r.name[0]}
                </div>
                <span className="font-medium text-stone-800 text-sm">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
