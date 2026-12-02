import type { Lang } from '../i18n/utils';

// Work history. Unlike the i18n JSON files, each entry keeps both languages side by side,
// so a job and its translation are always edited together.

/** A text in every supported language. */
export type Localized = Record<Lang, string>;

/** A client project inside a job (used for consulting roles). */
export interface Project {
  name: string;
  context: Localized;
  highlights: Localized[];
}

export interface Job {
  company: string;
  role: Localized;
  /** Year and month, e.g. "2025-06" */
  start: string;
  /** Year and month, or null if it is the current job */
  end: string | null;
  location: Localized;
  summary?: Localized;
  highlights?: Localized[];
  projects?: Project[];
  stack?: string[];
}

/** Most recent job first. */
export const experience: Job[] = [
  {
    company: 'FullStack Labs',
    role: { es: 'Software Engineer', en: 'Software Engineer' },
    start: '2025-06',
    end: '2026-11',
    location: { es: 'Remoto, Colombia', en: 'Remote, Colombia' },
    summary: {
      es: 'Trabajé en Connect, la plataforma interna de la empresa para reclutamiento, evaluación de candidatos, perfiles del equipo, ventas y tareas automatizadas.',
      en: "Worked on Connect, the company's internal platform for recruiting, candidate vetting, team-member profiles, sales and automated tasks.",
    },
    highlights: [
      {
        es: 'Construí la funcionalidad Async Phone Screen con Hireflix: los candidatos hacen su primera entrevista de forma asíncrona y sus respuestas llegan solas a la plataforma.',
        en: 'Built the Async Phone Screen feature with Hireflix: candidates take their first interview asynchronously and their answers land in the platform automatically.',
      },
      {
        es: 'Desarrollé una integración por webhooks con Calendly y Webflow que crea el contacto y el negocio automáticamente cada vez que un prospecto agenda una reunión.',
        en: 'Developed a Calendly/Webflow webhook integration that creates the contact and the deal automatically whenever a prospect books a meeting.',
      },
      {
        es: 'Implementé tareas automatizadas y cron jobs con configuraciones YAML, mantuve la integración con HubSpot y escribí un script para probar localmente las plantillas de correo de AWS SES.',
        en: 'Implemented automated tasks and cron jobs with YAML schedules, maintained the HubSpot integration and wrote a script to test AWS SES email templates locally.',
      },
      {
        es: 'Entregué features y mejoras de rendimiento pedidas por los usuarios, con pruebas en Vitest y Playwright y monitoreo con Sentry y SonarCloud.',
        en: 'Shipped user-requested features and performance improvements, tested with Vitest and Playwright and monitored with Sentry and SonarCloud.',
      },
      {
        es: 'Impulsé el desarrollo asistido por IA con Claude Code: agentes especializados de arquitectura, frontend y backend, y una skill de code review que clasifica los hallazgos por severidad.',
        en: 'Drove AI-assisted development with Claude Code: specialized architecture, frontend and backend agents, and a code-review skill that ranks findings by severity.',
      },
    ],
    stack: ['NestJS', 'React', 'PostgreSQL', 'Bun', 'Vitest', 'Playwright', 'Sentry', 'AWS SES', 'Claude Code'],
  },
  {
    company: 'Sofka Technologies',
    role: { es: 'Consultor de Desarrollo Full Stack', en: 'Development Consultant (Full Stack)' },
    start: '2021-06',
    end: '2025-06',
    location: { es: 'Medellín, Colombia (remoto)', en: 'Medellín, Colombia (remote)' },
    summary: {
      es: 'Consultor full stack en proyectos de salud y servicios sociales. Empecé con un programa de formación de 3 meses con mentoría en JavaScript, Java, Node.js y React.',
      en: 'Full stack consultant on healthcare and social services projects. Started with a 3-month mentored training program in JavaScript, Java, Node.js and React.',
    },
    projects: [
      {
        name: 'SURA',
        context: { es: 'aseguradora de salud', en: 'healthcare insurer' },
        highlights: [
          {
            es: 'Migré infraestructura legacy a AWS con Terraform, escribiendo Infraestructura como Código para el CDN, S3 y funciones Lambda.',
            en: 'Migrated legacy infrastructure to AWS with Terraform, writing Infrastructure as Code for the CDN, S3 and Lambda functions.',
          },
          {
            es: 'Definí y construí APIs REST con Express.js y PostgreSQL, y desarrollé funcionalidades de UI con React y Redux.',
            en: 'Defined and built REST APIs with Express.js and PostgreSQL, and developed UI features with React and Redux.',
          },
          {
            es: 'Desarrollé funcionalidades en Java Spring Boot con Clean Architecture como parte de la migración del backend.',
            en: 'Developed features in Java Spring Boot with Clean Architecture as part of the backend migration.',
          },
        ],
      },
      {
        name: 'eMed',
        context: { es: 'salud, pruebas de COVID-19', en: 'healthcare, COVID-19 testing' },
        highlights: [
          {
            es: 'Construí funcionalidades para la plataforma que gestionaba el agendamiento de pruebas de COVID-19 durante la pandemia.',
            en: 'Built features for the platform that managed COVID-19 test scheduling during the pandemic.',
          },
          {
            es: 'Backend con NestJS y Express.js sobre PostgreSQL; frontend con React, Next.js y Redux Toolkit.',
            en: 'Backend with NestJS and Express.js on PostgreSQL; frontend with React, Next.js and Redux Toolkit.',
          },
        ],
      },
      {
        name: 'Compensar',
        context: { es: 'beneficios y servicios de salud para empleados', en: 'employee benefits and health services' },
        highlights: [
          {
            es: 'Mantuve funciones AWS Lambda escritas en Node.js y Python.',
            en: 'Maintained AWS Lambda functions written in Node.js and Python.',
          },
        ],
      },
    ],
    stack: ['Express.js', 'NestJS', 'React', 'Next.js', 'Redux', 'PostgreSQL', 'Terraform', 'AWS Lambda', 'Java · Spring Boot', 'Python'],
  },
  {
    company: 'Argos USA',
    role: { es: 'Practicante de Análisis de Datos', en: 'Data Analyst Intern' },
    start: '2020-08',
    end: '2021-02',
    location: { es: 'Colombia', en: 'Colombia' },
  },
];
