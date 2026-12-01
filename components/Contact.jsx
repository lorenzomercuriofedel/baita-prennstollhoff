'use client';

import Image from 'next/image';
import { IconArrowUpRight, IconCalendar } from '@tabler/icons-react';
import { MapPin, Phone, Mail, Facebook, Instagram } from './Icons';
import { PROPERTY } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

const LISTING_URL = 'https://vacanzeinbaita.com/properties/baita-prennstoll-hof/';

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contatti" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <div className="flex items-center gap-3 text-amber-700 mb-4">
              <div className="w-8 h-px bg-amber-600" />
              <span className="text-xs tracking-[0.3em] uppercase font-medium">Contattaci</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-8">
              Contatti e <br />
              <span className="text-amber-700">disponibilità</span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-10">
              Scrivi o chiama {PROPERTY.owner} per disponibilità, prezzi e dettagli sul soggiorno.
              Apertura annuale, check-in dalle {PROPERTY.checkIn} e check-out entro le {PROPERTY.checkOut}.
            </p>

            <div className="space-y-4">
              {/* Row 1 — Indirizzo (full width) */}
              <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <MapPin />
                </div>
                <div>
                  <div className="font-medium text-stone-800">Indirizzo</div>
                  <div className="text-stone-500 text-sm">{PROPERTY.address}</div>
                  <div className="text-stone-400 text-xs mt-1">GPS {PROPERTY.gps}</div>
                </div>
              </div>

              {/* Row 2 — Telefono + Email */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Phone />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-stone-800 text-sm">Telefono</div>
                    <div className="text-stone-500 text-xs truncate">
                      <a
                        href={`tel:${PROPERTY.phone.replace(/\s+/g, '')}`}
                        className="text-amber-700 hover:underline"
                      >
                        {PROPERTY.phone}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Mail />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-stone-800 text-sm">Email</div>
                    <div className="text-stone-500 text-xs truncate">
                      <a
                        href="mailto:baitaprennstollhoff@gmail.com"
                        className="text-amber-700 hover:underline"
                      >
                        baitaprennstollhoff@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3 — Facebook + Instagram */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Facebook />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-stone-800 text-sm">Facebook</div>
                    <div className="text-stone-500 text-xs truncate">
                      <a
                        href="https://www.facebook.com/share/1EC4M6xvf5"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-700 hover:underline"
                      >
                        Prennstoll Hoff
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Instagram />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-stone-800 text-sm">Instagram</div>
                    <div className="text-stone-500 text-xs truncate">
                      <a
                        href="https://www.instagram.com/prennstollhoff"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-700 hover:underline"
                      >
                        @prennstollhoff
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col self-stretch overflow-hidden rounded-2xl border border-stone-200 bg-stone-50">
            <div
              className="bg-stone-900 bg-cover bg-center px-6 py-8 md:px-10 md:py-10"
              style={{ backgroundImage: 'linear-gradient(rgb(0 0 0 / 40%), rgb(0 0 0 / 40%)), url(/images/legno_chiaro.jpg)' }}
            >
              <div className="mb-6 inline-block max-w-full rounded-xl bg-white px-4 py-3">
                <Image src="/vacanze-in-baita.svg" alt="Vacanze in Baita" width={225} height={64} className="h-auto w-44 max-w-full" />
              </div>
              <h3 className="font-serif text-3xl text-white md:text-4xl">Disponibilità e richieste</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-300">
                Su Vacanze in Baita, il portale dedicato ai soggiorni in baita nel Trentino orientale, puoi consultare le disponibilità e inviare una richiesta di soggiorno.
              </p>
            </div>
            <div className="grid flex-1 auto-rows-fr gap-3 p-4 md:p-6">
              <a
                href={`${LISTING_URL}#listing_calendar`}
                className="group flex items-center gap-3 rounded-xl bg-amber-700 p-4 text-white transition-colors hover:bg-amber-800 md:p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/15">
                  <IconCalendar aria-hidden="true" className="h-6 w-6" stroke={1.5} />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">Consulta il calendario</span>
                  <span className="mt-1 block text-sm text-amber-50">Verifica le date disponibili</span>
                </span>
                <IconArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" stroke={1.5} />
              </a>
              <a
                href={`${LISTING_URL}#booking_form_request`}
                className="group flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 text-stone-800 transition-colors hover:border-amber-500 hover:bg-amber-50 md:p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-800">
                  <Mail aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">Vai al modulo di richiesta</span>
                  <span className="mt-1 block text-sm text-stone-600">Chiedi informazioni sul soggiorno</span>
                </span>
                <IconArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" stroke={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
