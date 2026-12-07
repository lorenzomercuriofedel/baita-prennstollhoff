'use client';

import { getTranslator } from '@/lib/i18n';
import Image from 'next/image';
import { useState } from 'react';
import { IconArrowUpRight, IconCalendar } from '@tabler/icons-react';
import { MapPin, Phone, Mail, Facebook, Instagram } from './Icons';
import { PROPERTY } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

const CONTACT_EMAIL = 'baitaprennstollhoff@gmail.com';
const LISTING_URL = 'https://vacanzeinbaita.com/properties/baita-prennstoll-hof/';

export default function Contact({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setStatus('error');
        setFeedback(result.error || 'Invio non riuscito. Riprova tra poco.');
        return;
      }

      form.reset();
      setStatus('success');
      setFeedback('Richiesta inviata. Ti risponderemo all’indirizzo indicato.');
    } catch {
      setStatus('error');
      setFeedback('Invio non riuscito. Riprova tra poco.');
    }
  }

  return (
    <section id="contatti" className="py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <div className="flex items-center gap-3 text-amber-700 mb-4">
              <div className="w-8 h-px bg-amber-600" />
              <span className="text-xs tracking-[0.3em] uppercase font-medium">{t("Contattaci")}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-8">
              {t("Contatti e")}{' '}<br />
              <span className="text-amber-700">{t("disponibilità")}</span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-10">
              {t("Scrivi o chiama")}{' '}{PROPERTY.owner}{' '}{t("per disponibilità, prezzi e dettagli sul soggiorno. Apertura annuale, check-in dalle")}{' '}{PROPERTY.checkIn}{' '}{t("e check-out entro le")}{' '}{PROPERTY.checkOut}.
            </p>

            <div className="space-y-4">
              {/* Row 1 — Indirizzo (full width) */}
              <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <MapPin />
                </div>
                <div>
                  <div className="font-medium text-stone-800">{t("Indirizzo")}</div>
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
                    <div className="font-medium text-stone-800 text-sm">{t("Telefono")}</div>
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
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-amber-700 hover:underline"
                      >
                        {CONTACT_EMAIL}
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

            <div
              className="mt-8 rounded-2xl bg-stone-900 bg-cover bg-center px-6 py-8 md:px-10 md:py-10"
              style={{ backgroundImage: 'linear-gradient(rgb(0 0 0 / 40%), rgb(0 0 0 / 40%)), url(/images/legno_chiaro.jpg)' }}
            >
              <div className="mb-6 inline-block max-w-full rounded-xl bg-white px-4 py-3">
                <Image src="/vacanze-in-baita.svg" alt="Vacanze in Baita" width={225} height={64} className="h-auto w-44 max-w-full" />
              </div>
              <h3 className="font-serif text-3xl text-white md:text-4xl">{t("Disponibilità e richieste")}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-300">
                {t("Su Vacanze in Baita, il portale dedicato ai soggiorni in baita nel Trentino orientale, puoi consultare le disponibilità.")}
              </p>
            </div>
          </div>

          <div className="self-start rounded-2xl border border-stone-200 bg-stone-50">
            <div className="space-y-6 p-4 md:p-6">
              <a
                href={`${LISTING_URL}#listing_calendar`}
                className="group flex items-center gap-3 rounded-xl bg-amber-700 p-4 text-white transition-colors hover:bg-amber-800 md:p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/15">
                  <IconCalendar aria-hidden="true" className="h-6 w-6" stroke={1.5} />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{t("Consulta il calendario")}</span>
                  <span className="mt-1 block text-sm text-amber-50">{t("Verifica le date disponibili")}</span>
                </span>
                <IconArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" stroke={1.5} />
              </a>

              <div>
                <h4 className="mb-2 font-serif text-2xl text-stone-800">{t("Richiedi informazioni")}</h4>
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                        {t("Nome e cognome *")}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        maxLength={120}
                        required
                        autoComplete="name"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm"
                        placeholder={t("Il tuo nome e cognome")}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        maxLength={254}
                        type="email"
                        required
                        autoComplete="email"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm"
                        placeholder={t("email@esempio.it")}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                        {t("Telefono")}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        maxLength={40}
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm"
                        placeholder={t("Numero di telefono")}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-guests" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                        {t("Ospiti")}
                      </label>
                      <select
                        id="contact-guests"
                        name="guests"
                        defaultValue="2"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} {t(n === 1 ? 'ospite' : 'ospiti')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor="contact-arrival" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                        {t("Arrivo desiderato")}
                      </label>
                      <input
                        id="contact-arrival"
                        name="arrival"
                        type="date"
                        className="w-full min-w-0 px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm"
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="contact-departure" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                        {t("Partenza desiderata")}
                      </label>
                      <input
                        id="contact-departure"
                        name="departure"
                        type="date"
                        className="w-full min-w-0 px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs text-stone-500 uppercase tracking-wider mb-2">
                      {t("Messaggio")}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                        maxLength={3000}
                      rows="4"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 focus:border-amber-500 focus:outline-none transition-colors text-sm resize-none"
                      placeholder={t("Raccontaci le tue esigenze...")}
                    />
                  </div>

                  <div hidden>
                    <input type="text" name="website" autoComplete="off" tabIndex={-1} />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-4 bg-amber-700 hover:bg-amber-600 text-white rounded-xl uppercase tracking-wider text-sm font-medium transition-all duration-300 shadow-lg shadow-amber-900/20 flex items-center justify-center gap-3"
                  >
                    {t(status === 'sending' ? 'Invio in corso…' : 'Invia richiesta')}
                  </button>
                  <p role="status" className={status === 'error' ? 'text-sm text-red-700' : 'text-sm text-stone-700'}>
                    {t(feedback)}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
