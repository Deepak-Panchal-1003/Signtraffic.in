/** Slug paths (section or section/item) that map to standalone app routes */
export const DEDICATED_ROUTE_REDIRECTS: Record<string, string> = {
  "customer-support": "/support",
  "customer-support/contact-us": "/contact-us",
  "customer-support/faqs": "/faq",
  "resources": "/support",
  "franchise": "/franchise-opportunities",
  "franchise/franchise-opportunities": "/franchise-opportunities",
  "industries": "/explore",
  "solutions": "/explore",
  "our-company": "/about",
};

export function getDedicatedRouteRedirect(slug: string[]): string | undefined {
  const path = slug.join("/");
  return DEDICATED_ROUTE_REDIRECTS[path];
}

export function getNavSectionHref(sectionSlug: string): string {
  return DEDICATED_ROUTE_REDIRECTS[sectionSlug] ?? `/${sectionSlug}`;
}

export function getNavItemHref(sectionSlug: string, itemSlug: string): string {
  return DEDICATED_ROUTE_REDIRECTS[`${sectionSlug}/${itemSlug}`] ?? `/${sectionSlug}/${itemSlug}`;
}

/** Sections that should never use the product portfolio slug layout */
export const UTILITY_SECTIONS = new Set(["support", "about"]);
