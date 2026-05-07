export interface SectionSnapshot {
  id: string;
  top: number;
  bottom: number;
}

interface SoftAnchorClickOptions {
  href: string | null;
  targetExists: boolean;
  button: number;
  isModified: boolean;
}

interface ContactReturnSnapOptions {
  contactReturnPending: boolean;
  isScrollingUp: boolean;
  heroTop: number;
  heroBottom: number;
  viewportHeight: number;
}

interface ResolveActiveNavHrefOptions {
  hash: string;
  viewportHeight: number;
  navSectionIds: string[];
  serviceSlugs: string[];
  legalSlugs: string[];
  sections: SectionSnapshot[];
}

export const resolveActiveNavHref = ({
  hash,
  viewportHeight,
  navSectionIds,
  serviceSlugs,
  legalSlugs,
  sections,
}: ResolveActiveNavHrefOptions) => {
  const normalizedHash = hash.replace(/^#\/?/, '');

  if (normalizedHash) {
    const hashHref = `#${normalizedHash}`;
    const navMatch = navSectionIds.find((id) => `#${id}` === hashHref);

    if (navMatch) {
      const section = sections.find((item) => item.id === normalizedHash);
      const sectionIsVisible = !section || (section.bottom > 80 && section.top < viewportHeight);

      if (sectionIsVisible) {
        return hashHref;
      }
    }

    if (serviceSlugs.some((slug) => `service-${slug}` === normalizedHash)) {
      return '#services';
    }

    if (legalSlugs.includes(normalizedHash)) {
      return '';
    }
  }

  const scanLine = viewportHeight * 0.72;
  return navSectionIds.reduce((current, id) => {
    const section = sections.find((item) => item.id === id);
    if (!section) return current;

    return section.top <= scanLine && section.bottom > 96 ? `#${id}` : current;
  }, '');
};

export const shouldHandleSoftAnchorClick = ({ href, targetExists, button, isModified }: SoftAnchorClickOptions) => {
  return href === '#contact' && targetExists && button === 0 && !isModified;
};

export const shouldSnapContactReturnToHeroTop = ({
  contactReturnPending,
  isScrollingUp,
  heroTop,
  heroBottom,
  viewportHeight,
}: ContactReturnSnapOptions) => {
  return contactReturnPending && isScrollingUp && heroTop < viewportHeight && heroBottom > 0;
};
