import { NavLink, ServiceItem, InfoCardData, ContactInfo } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Introductie', href: '#intro' },
  { label: 'Medisch Aanbod', href: '#services' },
  { label: 'Praktische Info', href: '#info' },
  { label: 'Contact', href: '#contact' },
];

export const CONTACT_DETAILS: ContactInfo = {
  address: 'Hamonterweg 207, 3950 Bocholt (Lozen)',
  phone: '+32 496 51 99 09',
  email: 'info@elviha.be',
  hours: [
    { day: "Ma-Di, Do", time: "08:00 - 12:00" },
    { day: "Ma-Di, Do", time: "15:00 - 18:00" },
    { day: "Woe", time: "14:00 - 18:00" },
    { day: "Vrijdag", time: "08:00 - 15:00" },
    { day: "Za-Zo", time: "Gesloten" }
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'general',
    title: 'Algemene Geneeskunde & Preventie',
    icon: 'fa-user-doctor',
    description: 'Behandeling van acute en chronische ziektes, Preventieve onderzoeken (kankerpreventie), Vaccinaties, Bloedafnames, ECG.'
  },
  {
    id: 'specific',
    title: 'Specifieke Behandelingen',
    icon: 'fa-stethoscope',
    description: 'Rookstopbegeleiding, Pijnbehandeling (infiltraties), Kleine ingrepen (wratten, hechtingen), Gynaecologie (uitstrijkjes).'
  },
  {
    id: 'wellness',
    title: 'Voeding & Welzijn',
    icon: 'fa-heart-pulse',
    description: 'Voedings- en dieetadvies (Pronocal), Psychologische ondersteuning, Alcoholpreventie.'
  }
];

export const PRACTICAL_INFO: InfoCardData[] = [
  {
    title: 'Vragen',
    icon: 'fa-circle-question',
    content: [
      'Bel secretariaat 0496/51.99.09',
      { text: 'Openningsuren:', hideIcon: true },
      { text: 'Ma-Di, Do, 08:00 - 12:00', hideIcon: true },
      { text: 'Ma-Di, Do, 15:00 - 18:00', hideIcon: true },
      { text: 'Woe, 14:00 - 18:00', hideIcon: true },
      { text: 'Vrijdag, 08:00 - 15:00', hideIcon: true }
    ]
  },
  {
    title: 'Betaling',
    icon: 'fa-wallet',
    content: [
      'Geconventioneerd.',
      'Cash & Payconiq (Mobiel).',
      'Geen Bancontact-terminal.'
    ]
  },
  {
    title: 'Resultaten & Voorschriften',
    icon: 'fa-file-medical',
    content: [
      'Maak een telefonishe afspraak voor kleine vragen en om resultaten te weten.',
      'Nieuwe medicatie wordt enkel tijdens raadpleging voorgeschreven.'
    ]
  }
];

export const EXTERNAL_BOOKING_URL = "https://cal.com/elviha";
export const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2503.468273648589!2d5.56846067688327!3d51.13689237173117!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c0d70425974051%3A0x667686b2454593!2sHamonterweg%20207%2C%203950%20Bocholt!5e0!3m2!1sen!2sbe!4v1709420000000!5m2!1sen!2sbe";

// Absolute path works better for assets in the public root
export const HERO_IMAGE_URL = "/freepik__background__14568.png";