/**
 * Dati della baita — testi, recensioni, servizi, distanze
 * Modificare qui per aggiornare i contenuti del sito.
 */

export const PROPERTY = {
  name: "Baita Prennstoll Hoff",
  brand: "Fierozzo, Valle dei Mòcheni",
  tagline: "Valle dei Mòcheni · 1.600 m",
  subtitle:
    "Qui il tempo rallenta. Nel silenzio e nei profumi della Valle dei Mòcheni, la natura diventa casa.",
  altitude: "1600",
  maxGuests: 5,
  bedrooms: 2,
  bathrooms: 1,
  owner: "Rosanna Moltrer",
  phone: "+39 335 7363 843",
  address: "Loc. Prennstoll, 38050 Fierozzo (Trento)",
  region: "Valle dei Mòcheni",
  checkIn: "16:00",
  checkOut: "10:00",
  cipat: "022085-AT-063082",
  cin: "IT022085C222W5BJ9Y",
  petsAllowed: "Sì",
  languages: "italiano, inglese, tedesco",
  minimumStay: "3 giorni / 2 notti, salvo alta stagione",
  gps: "46.114369, 11.346275",
  mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=11.316275%2C46.104369%2C11.376275%2C46.124369&layer=mapnik&marker=46.114369%2C11.346275",
};

export const USEFUL_INFO = [
  {
    title: "Soggiorno minimo",
    value: PROPERTY.minimumStay,
    description: "In alta stagione la permanenza minima è di una settimana.",
  },
  {
    title: "Animali ammessi",
    value: PROPERTY.petsAllowed,
    description: "Massimo due cani per soggiorno, con copertura assicurativa per eventuali danni.",
  },
  {
    title: "Check-in / Check-out",
    value: `${PROPERTY.checkIn} / ${PROPERTY.checkOut}`,
    description: "Orari indicativi, concordabili in fase di prenotazione.",
  },
];

export const ARRIVAL_TEXT = [
  "Da Pergine Valsugana si percorre la S.P. 8 della Valle dei Mòcheni fino a Canezza, poi la S.P. 135 Sinistra Fersina fino a Fierozzo S. Felice.",
  "L'ultimo tratto è strada sterrata e richiede il permesso forestale di transito rilasciato dal Comune di Fierozzo, che la proprietaria consegna all'arrivo.",
  "Gli ospiti vengono accompagnati alla baita. Coordinate GPS 46.114369, 11.346275.",
];

export const NCC_SERVICE = {
  text: "Sprovvisto di auto? È disponibile un servizio di noleggio con conducente da Trento o Pergine con Silvano.",
  phone: "+39 338 157 3550",
  phonePretty: "+39 338 157 3550",
};

export const ABOUT_TEXT = [
  "Una tipica baita di alta montagna costruita in legno e pietra e coperta da scandole realizzate a mano. Ogni dettaglio porta il segno di un mestiere antico. La baita è ad uso esclusivo: solo per voi, in totale privacy.",
  "All'interno, gli ambienti si raccolgono attorno alla stufa a legna: una zona giorno conviviale, due camere — matrimoniale e con letto a castello — per accogliere fino a cinque persone, con culla e lettino per i più piccoli.",
  "Fuori, il prato recintato avvolge la baita come una piccola isola. Da lì il bosco inizia, e con esso il silenzio della valle.",
];

export const HORSE_TEXT =
  "Qui il suono dei passi del cavallo accompagna giornate di libertà. Per chi viaggia con il proprio compagno, quattro box attrezzati 3×3 metri con abbeveratoio e pavimento in gomma. Dalla baita si imboccano i sentieri dell'Ippovia Orientale, tra panorami sconfinati e strade che si perdono nei boschi.";

export const WINTER_TEXT = [
  "D'inverno la neve trasforma la valle in una cartolina. La baita apre per le festività natalizie con soggiorno minimo di 6/7 notti, dedicata agli amanti di sci alpinismo e ciaspole.",
  "Gli ultimi 200 metri si percorrono a piedi, per vivere fin dall'arrivo l'atmosfera autentica della montagna. Ai bagagli pensa un quad cingolato, gratuitamente.",
];

export const SAUNA_TEXT =
  "Dal 2026 un nuovo rituale di benessere: una sauna esterna dove rilassarsi ascoltando il silenzio del bosco. Tempo di qualità per coppie e famiglie.";

export const AMENITIES = [
  { icon: "wifi", label: "Wi-Fi e TV", desc: "Connessione e televisione nella zona giorno" },
  { icon: "kitchen", label: "Cucina attrezzata", desc: "Pentole, stoviglie, frigorifero e congelatore" },
  { icon: "washMachine", label: "Bagno e lavatrice", desc: "Con biancheria inclusa" },
  { icon: "parking", label: "Posteggio auto scoperto", desc: "Parcheggio privato presso la baita" },
  { icon: "sauna", label: "Sauna esterna", desc: "Rituale di benessere immerso nel silenzio del bosco, dal 2026" },
  { icon: "horse", label: "Box per equini", desc: "4 box attrezzati con abbeveratoio e pavimento in gomma" },
];

export const REVIEWS = [
  {
    name: "Andrea Moser",
    text: "Abbiamo passato tre giorni indimenticabili, io mia moglie e i nostri tre bambini. Struttura stupenda, posto incantevole. Rosanna gentilissima.",
    stars: 5,
  },
  {
    name: "Serena Papette",
    text: "Quarto anno consecutivo che veniamo qui: posizione ideale per chi vuole staccare e godersi la tranquillità del posto. La baita ha tutti i comfort e si parte direttamente da casa per bellissime escursioni.",
    stars: 5,
  },
  {
    name: "Nicola",
    text: "La Baita Prennstoll è collocata in una posizione invidiabile. Sorprende la cura e la pulizia ma soprattutto la gentilezza di Rosanna. I benefici di un soggiorno in alta quota e delle escursioni tra i larici sono noti a tutti.",
    stars: 5,
  },
];

export const AREA_ACTIVITIES = [
  {
    slug: 'benessere',
    label: 'Benessere',
    title: 'Una coccola di benessere',
    description:
      "Trattamenti e rituali per concedersi un momento di pausa, direttamente in baita.",
    items: [
      {
        name: 'Le Streghe del Bosco',
        category: 'Experience direttamente in baita',
        description:
          'Massaggi rilassanti e trattamenti corpo in un ambiente accogliente, ideale dopo una giornata di escursioni.',
        distance: 'Servizio a domicilio',
        phone: '+39 340 481 6388',
        email: 'molinari.evelina@gmail.com',
        facebook: 'Le Streghe del Bosco',
        facebookLink: 'https://www.facebook.com/lestreghedelbosco1/',
        websiteText: 'www.lestreghedelbosco.it',
        websiteLink: 'https://www.lestreghedelbosco.it',
        image:
          'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    slug: 'ristoranti',
    label: 'Ristoranti',
    title: 'Dove mangiare',
    description:
      'Due malghe a pochi passi dalla baita, dove assaporare la cucina della valle con prodotti di malga.',
    items: [
      {
        name: 'Kaserbisn Hitt',
        category: 'Ristorante · 1.650 m',
        description:
          'Canederli, polenta, stinco al teroldego e torte fatte in casa. Tutto espresso, con vista sui Prati Imperiali. Aperto tutto l\'anno tranne il martedì.',
        distance: '1,6 km dalla baita',
        phone: '+39 348 816 3490',
        image:
          'https://www.iltrentinodeibambini.it/wp-content/uploads/2021/06/kaserbisn-hitt-iltrentinodeibambini-5.jpg',
      },
      {
        name: 'Malga Pletzn',
        category: 'Agriturismo · 1.600 m',
        description:
          'Kròpfen, formaggi freschi prodotti in loco, dolci della tradizione. Aperta da metà giugno a fine settembre.',
        distance: '3 km dalla baita',
        phone: '+39 327 557 3886',
        image:
          'https://www.iltrentinodeibambini.it/wp-content/uploads/2019/03/Malga-Pletzn-valle-dei-mocheni-iltrenitnodeibambini-1.jpg',
      },
    ],
  },
];

export const DISTANCES = [
  { place: "Fierozzo S. Felice", km: "7 km", desc: "Piccolo supermarket, bancomat, fermata autobus, ricarica e-bike e due bar ristorante" },
  { place: "Pergine Valsugana", km: "20 km", desc: "Stazione ferroviaria e piscina comunale" },
  { place: "Lago di Caldonazzo", km: "25 km", desc: "Spiaggia libera e attrezzata con noleggio pedalò, canoa, vela e windsurf" },
  { place: "Altopiano di Pinè", km: "30 min", desc: "Lago delle Piazze, Lago della Serraia e aree dove rilassarsi al sole" },
];

export const NAV_LINKS = [
  // { href: "#la-baita", label: "La Baita" },
  { href: "#galleria", label: "Galleria" },
  { href: "#servizi", label: "Servizi" },
  { href: "#cavalli", label: "Cavalli" },
  { href: "#cosa-fare", label: "Cosa fare" },
  { href: "#info-utili", label: "Info utili" },
  { href: "#recensioni", label: "Recensioni" },
  // { href: "#prenota", label: "Prenota" }, // disabilitato in attesa del calendario di prenotazione
  // { href: "#posizione", label: "Posizione" },
  { href: "#contatti", label: "Contatti" },
];
