'use client';

import { getTranslator } from '@/lib/i18n';
import { ChefHat, Massage, Phone, Mail, Facebook, Globe } from './Icons';
import { AREA_ACTIVITIES } from '@/lib/data';
import useReveal from '@/hooks/useReveal';

const GROUP_ICONS = {
  benessere: Massage,
  ristoranti: ChefHat,
};

export default function AreaActivities({ locale }) {
  const t = getTranslator(locale);
  const ref = useReveal();

  return (
    <section id="cosa-fare" className="py-24 bg-stone-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 reveal">
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 text-amber-700 mb-4">
            <div className="w-8 h-px bg-amber-600" />
            <span className="text-xs tracking-[0.3em] uppercase font-medium">{t("Cosa fare in zona")}</span>
            <div className="w-8 h-px bg-amber-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 leading-tight">
            {t("Esperienze")}{' '}<span className="text-amber-700">{t("a due passi")}</span>{' '}{t("dalla baita")}
          </h2>
          <p className="text-stone-500 mt-4">
            {t("Piccoli rituali di benessere e tavole della tradizione, per arricchire il soggiorno.")}
          </p>
        </div>

        <div className="space-y-16">
          {AREA_ACTIVITIES.map((group) => {
            const Icon = GROUP_ICONS[group.slug];

            return (
              <div key={group.slug}>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                  <div className="flex items-start gap-4">
                    {Icon && (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                        <Icon />
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.28em] text-amber-700">
                        {t(group.label)}
                      </p>
                      <h3 className="mt-2 text-2xl md:text-3xl font-serif text-stone-800">
                        {t(group.title)}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-stone-500 max-w-md md:text-right">
                    {t(group.description)}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {group.items.map((item, idx) => {
                    const isLone = group.items.length % 2 !== 0 && idx === group.items.length - 1;
                    if (isLone) {
                      return (
                        <article
                          key={item.name}
                          className="group md:col-span-2 overflow-hidden rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 md:grid md:grid-cols-2"
                        >
                          <div className="overflow-hidden bg-stone-100 md:aspect-auto aspect-[16/10]">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              loading="lazy"
                              decoding="async"
                              sizes="(min-width: 768px) 50vw, 100vw"
                            />
                          </div>
                          <div className="p-8 flex flex-col justify-center">
                            <p className="text-xs font-medium uppercase tracking-[0.24em] text-amber-700">
                              {t(item.category)}
                            </p>
                            <h4 className="mt-2 text-2xl font-serif text-stone-900">{item.name}</h4>
                            <p className="mt-3 text-sm leading-relaxed text-stone-600">
                              {t(item.description)}
                            </p>
                            <p className="mt-4 text-xs uppercase tracking-wider text-stone-500">
                              {t(item.distance)}
                            </p>
                            {(item.phone || item.email || item.facebook || item.websiteLink) && (
                              <div className="mt-4 space-y-2 border-t border-stone-100 pt-4">
                                {item.phone && (
                                  <a href={`tel:${item.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors">
                                    <Phone className="w-5 h-5 text-amber-600 shrink-0" /> {item.phone}
                                  </a>
                                )}
                                {item.email && (
                                  <a href={`mailto:${item.email}`} className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors">
                                    <Mail className="w-5 h-5 text-amber-600 shrink-0" /> {item.email}
                                  </a>
                                )}
                                {item.facebook && (
                                  <a
                                    href={item.facebookLink || `https://www.facebook.com/search/top?q=${encodeURIComponent(item.facebook)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors"
                                  >
                                    <Facebook className="w-5 h-5 text-amber-600 shrink-0" /> {item.facebook}
                                  </a>
                                )}
                                {item.websiteLink && (
                                <a
                                  href={item.websiteLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors"
                                >
                                  <Globe className="w-5 h-5 text-amber-600 shrink-0" /> {item.websiteText}
                                </a>
                              )}
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    }
                    return (
                      <article
                        key={item.name}
                        className="group overflow-hidden rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                            decoding="async"
                            sizes="(min-width: 768px) 45vw, 100vw"
                          />
                        </div>
                        <div className="p-6">
                          <p className="text-xs font-medium uppercase tracking-[0.24em] text-amber-700">
                            {t(item.category)}
                          </p>
                          <h4 className="mt-2 text-xl font-serif text-stone-900">{item.name}</h4>
                          <p className="mt-3 text-sm leading-relaxed text-stone-600">
                            {t(item.description)}
                          </p>
                          <p className="mt-4 text-xs uppercase tracking-wider text-stone-500">
                            {t(item.distance)}
                          </p>
                          {(item.phone || item.email || item.facebook) && (
                            <div className="mt-4 space-y-2 border-t border-stone-100 pt-4">
                              {item.phone && (
                                <a href={`tel:${item.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors">
                                  <Phone className="w-5 h-5 text-amber-600 shrink-0" /> {item.phone}
                                </a>
                              )}
                              {item.email && (
                                <a href={`mailto:${item.email}`} className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors">
                                  <Mail className="w-5 h-5 text-amber-600 shrink-0" /> {item.email}
                                </a>
                              )}
                              {item.facebook && (
                                <a
                                  href={`https://www.facebook.com/search/top?q=${encodeURIComponent(item.facebook)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors"
                                >
                                  <Facebook className="w-5 h-5 text-amber-600 shrink-0" /> {item.facebook}
                                </a>
                              )}
                              {item.websiteLink && (
                                <a
                                  href={item.websiteLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-700 transition-colors"
                                >
                                  <Globe className="w-5 h-5 text-amber-600 shrink-0" /> {item.websiteText}
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
