// Certifications and courses, most recent first. Names stay in their original language.

export interface Certification {
  name: string;
  issuer: string;
  year: number;
  /** Link to verify the credential, if the issuer provides one */
  url?: string;
}

/** Professional certifications, shown as cards. */
export const certifications: Certification[] = [
  { name: 'Fullstack Certification in React', issuer: 'FullStack Labs', year: 2025 },
  {
    name: 'GitHub Foundations',
    issuer: 'GitHub',
    year: 2024,
    url: 'https://www.credly.com/badges/095a8a07-3499-4c4d-a747-4926e18c1612/public_url',
  },
  { name: 'AWS Fundamentals', issuer: 'ITM', year: 2023 },
];

/** Shorter online courses, shown as a compact list. */
export const courses: Certification[] = [
  {
    name: 'Curso Básico de JavaScript',
    issuer: 'Platzi',
    year: 2021,
    url: 'https://platzi.com/p/Tewar_M/curso/1814-basico-javascript/diploma/detalle/',
  },
  {
    name: 'Curso Básico de MongoDB',
    issuer: 'Platzi',
    year: 2021,
    url: 'https://platzi.com/p/Tewar_M/curso/1533-mongodb/diploma/detalle/',
  },
  {
    name: 'Curso Definitivo de HTML y CSS',
    issuer: 'Platzi',
    year: 2020,
    url: 'https://platzi.com/p/Tewar_M/curso/2008-course/diploma/detalle/',
  },
  {
    name: 'Fundamentos de JavaScript',
    issuer: 'Platzi',
    year: 2020,
    url: 'https://platzi.com/p/Tewar_M/curso/1339-course/diploma/detalle/',
  },
  {
    name: 'Curso Práctico de React JS',
    issuer: 'Platzi',
    year: 2020,
    url: 'https://platzi.com/p/Tewar_M/curso/1651-course/diploma/detalle/',
  },
  {
    name: 'Curso de React.js',
    issuer: 'Platzi',
    year: 2020,
    url: 'https://platzi.com/p/Tewar_M/curso/1548-course/diploma/detalle/',
  },
  {
    name: 'Curso de Frontend Developer',
    issuer: 'Platzi',
    year: 2020,
    url: 'https://platzi.com/p/Tewar_M/curso/1640-course/diploma/detalle/',
  },
  {
    name: 'Curso Profesional de Git y GitHub',
    issuer: 'Platzi',
    year: 2020,
    url: 'https://platzi.com/p/Tewar_M/curso/1557-course/diploma/detalle/',
  },
];
