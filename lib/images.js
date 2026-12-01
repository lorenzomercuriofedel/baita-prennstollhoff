/**
 * ═══════════════════════════════════════════════════════════
 *  IMMAGINI — BAITA PRENNSTOLL HOF
 *  Path pubblici servite da /public/images/demo/
 * ═══════════════════════════════════════════════════════════
 */

const demoPath = '/images/demo';
const basePath = '/images/';

const img1 = `${demoPath}/Baita_Prennstolhof-1.jpg`;
const img2 = `${demoPath}/Baita_Prennstolhof-2.jpg`;
const img3 = `${demoPath}/Baita_Prennstolhof-3.jpg`;
const img4 = `${demoPath}/Baita_Prennstolhof-4.jpg`;
export const stableImage = `${basePath}/stalla/stalla_2.jpeg`;
const img6 = `${demoPath}/Baita_Prennstolhof-6.jpg`;
const img7 = `${demoPath}/Baita_Prennstolhof-7.jpg`;
const img8 = `${demoPath}/Baita_Prennstolhof-8.jpg`;
const img9 = `${demoPath}/Baita_Prennstolhof-9.jpg`;
const img10 = `${demoPath}/Baita_Prennstolhof-10.jpg`;
const img11 = `${demoPath}/Baita_Prennstolhof-11.jpg`;
const img12 = `${demoPath}/Baita_Prennstolhof-12.jpg`;
const img13 = `${demoPath}/Baita_Prennstolhof-13.jpg`;
const img14 = `${demoPath}/Baita_Prennstolhof-14.jpg`;
const img15 = `${demoPath}/Baita_Prennstolhof-15.jpg`;
const img16 = `${demoPath}/Baita_Prennstolhof-16.jpg`;
const img17 = `${demoPath}/Baita_Prennstolhof-17.jpg`;
const img18 = `${demoPath}/Baita_Prennstolhof-18.jpg`;
const img19 = `${demoPath}/Baita_Prennstolhof-19.jpg`;
const img20 = `${demoPath}/Baita_Prennstolhof-20.jpg`;

export const hero = img14;
// NB: il poster della Hero è ora un static import dentro components/Hero.jsx
// (per il blur placeholder), non più una stringa esportata da qui.

export const exterior1 = img1;
export const interior1 = img2;
export const fireplace = img3;
export const garden = img4;
export const winter =  `${basePath}/inverno/WhatsApp Image 2026-05-12 at 08.26.23 (3).jpeg`;

export const GALLERY = [
  { src: img14, alt: 'Vista esterna — Baita Prennstoll Hoff' },
  { src: img1, alt: 'Esterno baita — legno e pietra' },
  { src: img2, alt: 'Interno baita' },
  { src: img3, alt: 'Stufa a legna' },
  { src: img4, alt: 'Giardino recintato' },
  { src: stableImage, alt: 'Area box cavalli' },
  { src: img6, alt: 'Paesaggio invernale' },
  { src: img7, alt: 'Baita Prennstoll Hoff' },
  { src: img8, alt: 'Baita Prennstoll Hoff' },
  { src: img9, alt: 'Baita Prennstoll Hoff' },
  { src: img10, alt: 'Baita Prennstoll Hoff' },
  { src: img11, alt: 'Baita Prennstoll Hoff' },
  { src: img12, alt: 'Baita Prennstoll Hoff' },
  { src: img13, alt: 'Baita Prennstoll Hoff' },
  { src: img15, alt: 'Baita Prennstoll Hoff' },
  { src: img16, alt: 'Baita Prennstoll Hoff' },
  { src: img17, alt: 'Baita Prennstoll Hoff' },
  { src: img18, alt: 'Baita Prennstoll Hoff' },
  { src: img19, alt: 'Baita Prennstoll Hoff' },
  { src: img20, alt: 'Baita Prennstoll Hoff' },
];

/**
 * ═══════════════════════════════════════════════════════════
 *  ALBUMS — galleria suddivisa per cartelle (hardcoded)
 *  La cartella "demo" è volutamente esclusa.
 * ═══════════════════════════════════════════════════════════
 */

const buildAlbum = (folder, files) =>
  files.map((file) => ({
    src: encodeURI(`${basePath}${folder}/${file}`),
    alt: `${folder.replace(/_/g, ' ')} — Baita Prennstoll Hoff`,
  }));

const esternoFiles = [
  'esterno_nuova_1.jpg',
  'baita_esterno_1.jpeg',
  'Baita_esterno_6.jpeg',
  'baita_esterno_3.jpeg',
  'baita_esterno_4.jpeg',
  'baita_esterno_5.jpeg',
  'baita_esterno_7.jpeg',
  'baita_esterno_8.jpeg',
  'PHOTO-2026-05-16-19-26-27.jpg',
  'WhatsApp Image 2026-05-12 at 08.26.22.jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.23.jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.23 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.23 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.24.jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.24 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.24 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.24 (3).jpeg',
  'WhatsApp Image 2026-05-12 at 08.28.57.jpeg',
  'WhatsApp Image 2026-05-12 at 08.28.57 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.28.57 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.01.jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.09.jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.09 (3).jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.10.jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.10 (1).jpeg',
];

const zonaGiornoFiles = [
  'zona_giorno_nuova_1.jpg',
  'saletta_con_tavolo_e_cucina_1.jpeg',
  'saletta_con_tavolo_e_cucina_2.jpeg',
  'saletta_con_tavolo_1.jpeg',
  'saletta_con_tavolo_2.jpeg',
  'fiori_tagliere_e_vino.jpeg',
  'decorazione_benvenuto.jpeg',
];

const zonaNotteFiles = [
  'zona_notte_nuova_1.jpg',
  'camera_da_letto_matrimoniale_1.jpeg',
  'camera_da_letto_matrimoniale_2.jpeg',
  'camera_da_letto_matrimoniale_3.jpeg',
  'camera_da_letto_matrimoniale_4.jpeg',
  'camera_da_letto_castello_1.jpeg',
  'camera_da_letto_castello_2.jpeg',
  'camera_da_letto_castello_3.jpeg',
  'camera_da_letto_castello_4.jpeg',
  'WhatsApp Image 2026-05-12 at 08.30.21.jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.09 (1).jpeg',
];

const invernoFiles = [
  'WhatsApp Image 2026-05-12 at 08.30.41.jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.00 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.00 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.01.jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.01 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.01 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.01 (3).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.02.jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.02 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.02 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.32.47.jpeg',
  'WhatsApp Image 2026-05-12 at 08.34.59.jpeg',
  'WhatsApp Image 2026-05-12 at 08.35.00.jpeg',
  'WhatsApp Image 2026-05-12 at 08.35.01.jpeg',
  'WhatsApp Image 2026-05-12 at 08.35.01 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.35.01 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.26.23 (3).jpeg',
  'WhatsApp Image 2026-05-12 at 08.29.09 (2).jpeg',
];

const naturaFiles = [
  'WhatsApp Image 2026-05-12 at 08.37.20.jpeg',
  'WhatsApp Image 2026-05-12 at 08.39.09.jpeg',
  'WhatsApp Image 2026-05-12 at 08.39.10.jpeg',
  'WhatsApp Image 2026-05-12 at 08.39.11.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.47.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.48.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.49.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.49 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.51.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.52.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.52 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.53.jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.53 (1).jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.53 (2).jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.53 (3).jpeg',
  'WhatsApp Image 2026-05-12 at 08.41.53 (4).jpeg',
];

const stallaFiles = [
  'stalla_2.jpeg',
  'stalla_3.jpeg',
  'baita_esterno_2.jpeg',
  'stalla_1.jpeg',
];

const planimetriaFiles = ['piano terra.png', 'primo piano.png'];

const bagnoFiles = ['bagno1.jpg', 'bagno2.jpg', 'bagno3.jpg'];

export const ALBUMS = [
  {
    slug: 'esterno',
    title: 'Esterno',
    description:
      'Legno e pietra, scandole fatte a mano, un prato d’alpeggio recintato che abbraccia la baita. Lo scenario in cui i giorni scorrono lenti.',
    images: buildAlbum('esterno', esternoFiles),
  },
  {
    slug: 'zona_giorno',
    title: 'Zona giorno',
    description:
      'Cucina e soggiorno open space, il crepitio della stufa, la tavola apparecchiata. L’angolo conviviale dove ci si ritrova.',
    images: buildAlbum('zona_giorno', zonaGiornoFiles),
  },
  {
    slug: 'zona_notte',
    title: 'Zona notte',
    description:
      'Una romantica matrimoniale e una cameretta con letto a castello e singolo. Per i più piccoli, culla e lettino dedicati.',
    images: buildAlbum('zona_notte', zonaNotteFiles),
  },
  {
    slug: 'bagno',
    title: 'Bagno',
    description:
      'Il bagno della baita, con doccia e tutti i comfort necessari per un soggiorno piacevole.',
    images: buildAlbum('bagno', bagnoFiles),
  },
  {
    slug: 'inverno',
    title: 'Inverno',
    description:
      'La neve trasforma la valle in una cartolina. Gli ultimi 200 metri si percorrono a piedi: i bagagli arrivano in quad cingolato.',
    images: buildAlbum('inverno', invernoFiles),
  },
  {
    slug: 'natura_e_paesaggi',
    title: 'Natura e paesaggi',
    description:
      'Larici e abeti, prati d’alpeggio, tramonti sulle creste. La cornice in cui la baita è custodita, a 1.600 metri.',
    images: buildAlbum('natura_e_paesaggi', naturaFiles),
  },
  {
    slug: 'stalla',
    title: 'Stalla',
    description:
      'Quattro box 3×3 con abbeveratoio e pavimento in gomma. Pensati per chi viaggia con il proprio cavallo.',
    images: buildAlbum('stalla', stallaFiles),
  },
  {
    slug: 'planimetria',
    title: 'Planimetria',
    description: 'Piano terra e sottotetto: la disposizione degli spazi della baita.',
    images: buildAlbum('planimetria', planimetriaFiles),
  },
];
