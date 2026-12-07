// Tutti i dati di contatto e i contenuti "che cambiano" stanno qui:
// per aggiornare prezzi, date o recapiti basta modificare questo file.

export const site = {
  name: 'Calciavacanza',
  legalName: 'Calciavacanza Travel & Sport',
  owner: 'Calciavacanza Travel & Sport di Davide Di Giovanni',
  tagline: 'Vacanze sportive nelle isole italiane',
  vat: '12936340962',
  phone: '+39 353 3720290',
  phoneHref: 'tel:+393533720290',
  phoneAlt: '+39 339 1023568',
  phoneAltHref: 'tel:+393391023568',
  whatsapp: '393533720290',
  email: 'info@calciavacanza.it',
  pec: 'calciavacanzatravelsport@pro-pec.it',
  address: 'Via Luigi Pirandello 161, 20099 Sesto San Giovanni (MI)',
  foundedYear: 2023,
  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/calciavacanzatravelsport/' },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61557421590585' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@calciavacanzatravelsport' },
    { name: 'YouTube', href: 'https://www.youtube.com/@calciavacanzatravelsport' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/davide-di-giovanni-37a166262/' },
  ],
  bank: {
    holder: 'CALCIAVACANZATRAVEL&SPORT',
    address: 'Piazza IV Novembre 22, 20099 Sesto San Giovanni (MI)',
    iban: 'IT51L0306920705100000062864',
    bic: 'BCITITMM',
  },
} as const

/** Link WhatsApp con messaggio precompilato. */
export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mailLink = (subject: string, body?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const trip = {
  title: 'Vacanza Sportiva Budoni 2026',
  place: 'Budoni (SS), Sardegna',
  dates: '8 – 15 luglio 2026',
  startDate: '2026-07-08',
  packages: [
    {
      id: 'base',
      name: 'Base',
      price: 850,
      features: ['Volo A/R Milano Malpensa ⇄ Olbia', 'Alloggio in casa indipendente (6 persone)', 'Torneo di calcio a 6 allo Stadio di Budoni'],
    },
    {
      id: 'plus',
      name: 'Plus',
      price: 950,
      highlight: true,
      features: ['Tutto il pacchetto Base', 'Escursione a Tavolara in motonave con pranzo a bordo'],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 1050,
      features: ['Tutto il pacchetto Base', 'Escursione a Tavolara', 'Escursione a Orosei alla scoperta delle calette nascoste'],
    },
  ],
  included: ['Divisa ufficiale Calciavacanza', 'Assicurazione completa (Garanzia Polipo)', 'Zaino ufficiale', 'Assistenza H24 per tutto il viaggio'],
  siblingDiscount: 50,
} as const

export const calcetto = {
  name: 'Calcetto a 6',
  area: 'Lombardia',
  duration: '60 minuti',
  details: ['Campo sintetico coperto', 'Arbitro incluso', 'Aperto a ragazze e ragazzi'],
  price: 12,
} as const

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  photo?: string
}

export const products: Product[] = [
  { id: 'kit-casa', name: 'Kit Casa', description: 'Maglia a strisce verticali bianco-azzurre', price: 40, image: '/img/maglia-casa.jpg', photo: '/img/giocatore-casa.jpg' },
  { id: 'kit-trasferta', name: 'Kit Trasferta', description: 'Maglia bianca con banda diagonale azzurra', price: 40, image: '/img/maglia-trasferta.jpg', photo: '/img/giocatrice-trasferta.jpg' },
  { id: 'portiere-casa', name: 'Portiere Casa', description: 'Maglia a manica lunga blu', price: 45, image: '/img/portiere-casa.jpg', photo: '/img/portiere-casa-foto.jpg' },
  { id: 'portiere-trasferta', name: 'Portiere Trasferta', description: 'Maglia a manica lunga nera', price: 45, image: '/img/portiere-trasferta.jpg', photo: '/img/portiere-trasferta-foto.jpg' },
]

export const destinations = [
  { name: 'Sardegna', text: 'Mare cristallino, calette nascoste e il torneo estivo allo Stadio di Budoni.' },
  { name: 'Sicilia', text: 'Sole, cultura e cucina: l’isola più grande del Mediterraneo da vivere in famiglia.' },
  { name: "Isola d'Elba", text: 'Spiagge, sentieri e borghi a due passi dalla Toscana.' },
  { name: 'Lago di Garda', text: 'Il lago più grande d’Italia, perfetto per un weekend con tutta la famiglia.' },
] as const

export const euro = (n: number) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(n)
