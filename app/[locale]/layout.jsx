import '../globals.css';
import { notFound } from 'next/navigation';
import { getTranslator, isLocale, languages, localeAlternates } from '@/lib/i18n';

const metadata = {
  title: 'Baita Prennstoll Hoff — Valle dei Mòcheni, 1.600 m',
  authors: [{ name: 'Lorenzo Mercurio Fedel' }, { name: 'Mirko Bosetti' }
  ],
  description:
    'Tipica baita di alta montagna in Valle dei Mòcheni a 1.600 metri. Legno, pietra e scandole fatte a mano. Prato recintato, sauna esterna, box per cavalli.',
  keywords: [
    'baita',
    'montagna',
    'Valle dei Mòcheni',
    'Fierozzo',
    'Trentino',
    'vacanze in baita',
    'vacanze con cavalli',
    'sauna esterna',
    'sci alpinismo',
    'ciaspole',
  ],
  openGraph: {
    title: 'Baita Prennstoll Hoff — Valle dei Mòcheni',
    description:
      'Qui il tempo rallenta. Tipica baita di alta montagna a 1.600 metri, in Valle dei Mòcheni.',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1c1917',
};

export function generateStaticParams() {
  return languages.map(({ code }) => ({ locale: code }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getTranslator(locale);
  const title = t(metadata.title);
  const description = t(metadata.description);
  return {
    ...metadata,
    title,
    description,
    openGraph: { ...metadata.openGraph, title, description },
    alternates: localeAlternates(locale),
  };
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-white font-sans text-stone-800">{children}</body>
    </html>
  );
}
