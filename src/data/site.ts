// Content taken from realkapital.no — language and wording kept from the client.

export type NavItem = { label: string; href?: string; img?: string };

// Main menu: the same three options as the original site.
// Only "Næringsmegling" is built as its own page; the rest are left unlinked on purpose.
export const mainNav: NavItem[] = [
  { label: 'Næringsmegling', href: '/naeringsmegling', img: 'beige-skyscrapers' },
  { label: 'Eiendomsutvikling', img: 'heisekran' },
  { label: 'Investeringer', img: 'antique-backdrop-background-131639' },
];

// Secondary menu (hamburger) — same options as the original.
export const secondaryNav: NavItem[] = [
  { label: 'Ansatte', img: 'reception' },
  { label: 'Analyseportal', img: 'trapp-lyset' },
  { label: 'Tjenesteområder', img: 'sementstruktur' },
  { label: 'Ledige lokaler', img: 'dame-shopping' },
  { label: 'Utvalgte referanser', href: '/referanser', img: 'higt36-fotograf-knut-neerland-31694' },
  { label: 'Om Realkapital', img: 'peak02' },
  { label: 'Nyheter', img: 'wall' },
];

export const services = [
  { name: 'Strategisk rådgivning', img: 'blyantstige-bla', area: 'Næringsmegling',
    text: 'I næringseiendom henger alt sammen med alt. Vi hjelper deg å se sammenhengene, forstå konsekvensene og ta de riktige valgene.' },
  { name: 'Leietakerrådgivning', img: 'reception', area: 'Næringsmegling',
    text: 'Vi er din uavhengige rådgiver når du skal finne, forhandle og tilpasse kontor-, lager- og logistikk-arealer.' },
  { name: 'Transaksjoner', img: 'sementstruktur', area: 'Næringsmegling',
    text: 'Vi bistår norske og internasjonale eiendomsinvestorer med rådgivning og gjennomføring av kjøp og salg av næringseiendom på tvers av alle segmenter.' },
  { name: 'Utleie', img: 'copper-building', area: 'Næringsmegling',
    text: 'Vi bistår gårdeiere strategisk og operasjonelt med utleie av kontor-, handels-, lager-, logistikk- og industrieiendom.' },
  { name: 'Verdivurdering', img: 'peak02', area: 'Næringsmegling',
    text: 'Realkapital gjennomfører årlig over 2 500 verdsettelser med en samlet eiendomsverdi på nær 600 milliarder kroner.' },
  { name: 'Analyse', img: 'trapp-lyset', area: 'Næringsmegling',
    text: 'Eiendomsmarkedet står aldri stille. Vi følger utviklingen og gir kundene tydelige svar på hva som skjer, hvorfor det skjer, og hva som kommer.' },
  { name: 'Eiendomsinvesteringer', img: 'antique-backdrop-background-131639', area: 'Investeringer',
    text: 'For Realkapital Investor er det essensielt med aktivt eierskap i investeringer vi gjennomfører, og vi investerer kun i eiendommer vi selv ønsker å utvikle og foredle.' },
  { name: 'Eiendomsutvikling og rådgivning', img: 'heisekran', area: 'Eiendomsutvikling',
    text: 'Profesjonell rådgivning og prosjektstyring som sikrer effektiv gjennomføring og bærekraftige resultater.' },
  { name: 'Teknisk forvaltning', img: 'ventilasjon', area: 'Eiendomsutvikling',
    text: 'Riktig balanse mellom kvalitet og kostnad — for trygghet og trivsel for både gårdeier og leietaker.' },
];

export const areas = [
  {
    name: 'Næringsmegling', href: '/naeringsmegling', img: 'beige-skyscrapers',
    text: 'Vi tilbyr rådgivning i det norske eiendomsmarkedet innen transaksjoner, utleie, leietakerrådgivning og verdivurdering. Våre tjenester retter seg primært mot profesjonelle investorer, leietakere og gårdeiere.',
    services: ['Strategisk rådgivning', 'Leietakerrådgivning', 'Transaksjoner', 'Utleie', 'Verdivurdering', 'Analyse'],
  },
  {
    name: 'Eiendomsutvikling', img: 'heisekran',
    text: 'Vi rådgir og bistår eiendomsbesittere, leietakere og investorer gjennom hele utviklingsprosessen – fra idé og regulering til bygging, rehabilitering og forvaltning.',
    services: ['Eiendomsutvikling og rådgivning', 'Teknisk forvaltning'],
  },
  {
    name: 'Investeringer', img: 'antique-backdrop-background-131639',
    text: 'Realkapital Investor kjøper, co-investerer, verdiutvikler og realiserer eiendomsinvesteringer med god risikojustert avkastning.',
    services: ['Eiendomsinvesteringer'],
  },
];

export const news = [
  { title: 'What´s next oktober 2026', date: '19. oktober 2026', cat: "What's next", img: 'kjoereport' },
  { title: 'Transaksjoner søker analytiker', date: '15. oktober 2026', cat: 'Aktuelt', img: 'brun-skyskraper' },
  { title: 'What´s next august 2026', date: '25. august 2026', cat: "What's next", img: 'wall' },
];

export const img = (name: string) => `/img/${name}.webp`;
