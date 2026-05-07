import { resolveActiveNavHref } from '../src/navigation';

const navSectionIds = ['hero', 'about', 'services', 'cases', 'reviews', 'faq'];
const serviceSlugs = ['website-development'];
const legalSlugs = ['privacy-policy'];

const assertEqual = (actual: string, expected: string, message: string) => {
  if (actual !== expected) {
    throw new Error(`${message}\nExpected: ${expected}\nReceived: ${actual}`);
  }
};

assertEqual(
  resolveActiveNavHref({
    hash: '',
    viewportHeight: 720,
    navSectionIds,
    serviceSlugs,
    legalSlugs,
    sections: [
      { id: 'hero', top: -2480, bottom: -1760 },
      { id: 'about', top: -1220, bottom: -420 },
      { id: 'services', top: -520, bottom: -80 },
      { id: 'cases', top: 88, bottom: 960 },
      { id: 'reviews', top: 980, bottom: 1680 },
      { id: 'faq', top: 1720, bottom: 2300 },
    ],
  }),
  '#cases',
  'scrolling without a URL hash should activate the visible section, not Home',
);

assertEqual(
  resolveActiveNavHref({
    hash: '',
    viewportHeight: 720,
    navSectionIds,
    serviceSlugs,
    legalSlugs,
    sections: [
      { id: 'hero', top: 0, bottom: 720 },
      { id: 'about', top: 720, bottom: 1440 },
    ],
  }),
  '#hero',
  'the top of the landing page should still activate Home',
);

assertEqual(
  resolveActiveNavHref({
    hash: '#service-website-development',
    viewportHeight: 720,
    navSectionIds,
    serviceSlugs,
    legalSlugs,
    sections: [],
  }),
  '#services',
  'service detail routes should keep Services active',
);

assertEqual(
  resolveActiveNavHref({
    hash: '#privacy-policy',
    viewportHeight: 720,
    navSectionIds,
    serviceSlugs,
    legalSlugs,
    sections: [],
  }),
  '',
  'legal routes should not mark a landing nav item active',
);

console.log('navigation active-state checks passed');
