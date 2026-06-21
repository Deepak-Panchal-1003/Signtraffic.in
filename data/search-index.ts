import { galleryCategories } from "./gallery-data";
import { getNavItemHref, getNavSectionHref } from "./dedicated-routes";
import { siteData, sectionLabels } from "./site-data";

export type SearchResult = {
  title: string;
  description?: string;
  href: string;
  category: string;
};

const STATIC_PAGES: SearchResult[] = [
  { title: "Home", href: "/", category: "Pages" },
  { title: "Products", href: "/products", category: "Pages" },
  { title: "Services", href: "/services", category: "Pages" },
  { title: "About Us", href: "/about", category: "Pages" },
  { title: "Support", href: "/support", category: "Pages" },
  { title: "Explore", href: "/explore", category: "Pages" },
  { title: "Portfolio", href: "/portfolio", category: "Pages" },
  { title: "Contact Us", href: "/contact-us", category: "Pages" },
  { title: "FAQ", href: "/faq", category: "Pages" },
  { title: "Blog", href: "/blog", category: "Pages" },
  { title: "Careers", href: "/careers", category: "Pages" },
  { title: "Franchise Opportunities", href: "/franchise-opportunities", category: "Pages" },
  { title: "Worldwide Locations", href: "/worldwide", category: "Pages" },
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function matchesQuery(text: string | undefined, query: string): boolean {
  if (!text) return false;
  return normalize(text).includes(query);
}

function hrefForItemSlug(slug: string): string | undefined {
  for (const section of siteData) {
    const item = section.items.find((entry) => entry.slug === slug);
    if (item) return getNavItemHref(section.slug, item.slug);
  }
  return undefined;
}

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [...STATIC_PAGES];

  for (const section of siteData) {
    results.push({
      title: section.title,
      description: section.description,
      href: getNavSectionHref(section.slug),
      category: sectionLabels[section.section],
    });

    for (const item of section.items) {
      results.push({
        title: item.name,
        description: item.description,
        href: getNavItemHref(section.slug, item.slug),
        category: section.title,
      });
    }
  }

  for (const category of galleryCategories) {
    const href = hrefForItemSlug(category.slug);
    if (!href) continue;
    if (results.some((entry) => entry.href === href)) continue;
    results.push({
      title: category.name,
      description: `Browse ${category.name} projects and solutions.`,
      href,
      category: "Portfolio",
    });
  }

  return results;
}

const SEARCH_INDEX = buildIndex();

export function searchSite(query: string, limit = 24): SearchResult[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  const scored = SEARCH_INDEX.map((entry) => {
    const haystack = normalize(
      [entry.title, entry.description, entry.category, entry.href].filter(Boolean).join(" ")
    );

    const tokenHits = tokens.filter((token) => haystack.includes(token)).length;
    const exactTitle = normalize(entry.title) === normalizedQuery;
    const titleStarts = normalize(entry.title).startsWith(normalizedQuery);
    const titleIncludes = haystack.includes(normalizedQuery);

    let score = tokenHits;
    if (titleIncludes) score += 2;
    if (titleStarts) score += 3;
    if (exactTitle) score += 5;

    return { entry, score };
  })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));

  const unique = new Map<string, SearchResult>();
  for (const { entry } of scored) {
    if (!unique.has(entry.href)) unique.set(entry.href, entry);
  }

  return [...unique.values()].slice(0, limit);
}
