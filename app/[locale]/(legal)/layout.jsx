import { getTranslator, localePath } from '@/lib/i18n';
import Link from 'next/link';

export default async function LegalLayout({ children, params }) {
  const { locale } = await params;
  const t = getTranslator(locale);
  return (
    <main className="min-h-screen bg-stone-50 px-4 py-12 md:py-20">
      <div className="mx-auto max-w-3xl">
        <Link href={localePath(locale, "/")} className="inline-block font-medium text-amber-800 hover:underline">
          {t("← Torna al sito")}
        </Link>
        <article className="mt-6 space-y-5 rounded-2xl border border-stone-200 bg-white p-6 leading-relaxed text-stone-700 md:p-12 [&_a]:text-amber-800 [&_a]:underline [&_h1]:font-serif [&_h1]:text-4xl [&_h1]:text-stone-900 [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-stone-900">
          {children}
        </article>
      </div>
    </main>
  );
}
