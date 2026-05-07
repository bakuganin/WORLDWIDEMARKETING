import { resolveActiveNavHref, shouldHandleSoftAnchorClick, shouldSnapContactReturnToHeroTop } from '../src/navigation';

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

assertEqual(
  resolveActiveNavHref({
    hash: '#contact',
    viewportHeight: 720,
    navSectionIds,
    serviceSlugs,
    legalSlugs,
    sections: [
      { id: 'hero', top: -6200, bottom: -5480 },
      { id: 'about', top: -5200, bottom: -4480 },
      { id: 'services', top: -4100, bottom: -3200 },
      { id: 'cases', top: -2600, bottom: -1800 },
      { id: 'reviews', top: -1500, bottom: -820 },
      { id: 'faq', top: -700, bottom: -120 },
    ],
  }),
  '',
  'contact should not leave Home active when no tracked nav section is visible',
);

assertEqual(
  String(
    shouldHandleSoftAnchorClick({
      href: '#contact',
      targetExists: true,
      button: 0,
      isModified: false,
    }),
  ),
  'true',
  'same-page contact clicks should be handled with soft scrolling',
);

assertEqual(
  String(
    shouldHandleSoftAnchorClick({
      href: '#contact',
      targetExists: true,
      button: 0,
      isModified: true,
    }),
  ),
  'false',
  'modified contact clicks should keep native browser behavior',
);

assertEqual(
  String(
    shouldHandleSoftAnchorClick({
      href: '#contact',
      targetExists: false,
      button: 0,
      isModified: false,
    }),
  ),
  'false',
  'contact clicks should fall back when the target is not on the current page',
);

assertEqual(
  String(
    shouldSnapContactReturnToHeroTop({
      contactReturnPending: true,
      isScrollingUp: true,
      heroTop: -280,
      heroBottom: 610,
      viewportHeight: 860,
    }),
  ),
  'true',
  'returning upward from contact into hero should snap to the real page top',
);

assertEqual(
  String(
    shouldSnapContactReturnToHeroTop({
      contactReturnPending: true,
      isScrollingUp: false,
      heroTop: -280,
      heroBottom: 610,
      viewportHeight: 860,
    }),
  ),
  'false',
  'contact return snapping should only happen while scrolling upward',
);

assertEqual(
  String(
    shouldSnapContactReturnToHeroTop({
      contactReturnPending: true,
      isScrollingUp: true,
      heroTop: -900,
      heroBottom: -120,
      viewportHeight: 860,
    }),
  ),
  'false',
  'contact return snapping should wait until hero is visible again',
);

console.log('navigation active-state checks passed');
