// Maps each technology name (as written in profile.ts and experience.ts) to an SVG icon.
// Brand icons come from Simple Icons (https://simpleicons.org, CC0). They are inlined
// at build time, so no icon library ships to the browser.
import {
  siBun,
  siClaude,
  siExpress,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedux,
  siSentry,
  siSpringboot,
  siTerraform,
  siTypescript,
  siVitest,
} from 'simple-icons';

/** An SVG path on a 24x24 grid, drawn either filled (brand logos) or as an outline. */
export interface TechIcon {
  path: string;
  style: 'fill' | 'stroke';
}

const brand = (icon: { path: string }): TechIcon => ({ path: icon.path, style: 'fill' });

// Simple Icons does not include AWS, Java or Playwright (the brands asked to be removed),
// so these use generic outline icons instead.
const CLOUD: TechIcon = {
  path: 'M7 18a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5Z',
  style: 'stroke',
};

/** Shown for any technology without its own icon. */
const CODE: TechIcon = {
  path: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  style: 'stroke',
};

const icons: Record<string, TechIcon> = {
  AWS: CLOUD,
  'AWS Lambda': CLOUD,
  'AWS SES': CLOUD,
  Bun: brand(siBun),
  'Claude Code': brand(siClaude),
  'Express.js': brand(siExpress),
  'Java · Spring Boot': brand(siSpringboot),
  NestJS: brand(siNestjs),
  'Next.js': brand(siNextdotjs),
  'Node.js': brand(siNodedotjs),
  PostgreSQL: brand(siPostgresql),
  Python: brand(siPython),
  React: brand(siReact),
  Redux: brand(siRedux),
  Sentry: brand(siSentry),
  Terraform: brand(siTerraform),
  TypeScript: brand(siTypescript),
  Vitest: brand(siVitest),
};

export function getTechIcon(name: string): TechIcon {
  return icons[name] ?? CODE;
}
