import './globals.css';

export const metadata = {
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

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body className="min-h-screen bg-white font-sans text-stone-800">{children}</body>
    </html>
  );
}
