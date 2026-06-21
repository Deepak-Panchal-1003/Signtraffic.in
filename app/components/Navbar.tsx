"use client";
import { siteData, sectionLabels } from "@/data/site-data";
import type { SiteSection } from "@/data/site-data";
import { getNavItemHref, getNavSectionHref } from "@/data/dedicated-routes";
import { useState, useRef } from "react";
import Link from "next/link";
import Logo from "./Logo";
import SearchOverlay from "./SearchOverlay";

const SECTION_NAV_LABELS: Record<string, string> = {
  products: "PRODUCTS",
  services: "SERVICES",
  about: "ABOUT US",
  support: "HELP & SUPPORT",
  explore: "EXPLORE POSSIBILITIES",
};

const NAV_SECTIONS = ["products", "services", "about", "support", "explore"] as const;

type NavGroup = {
  name: string;
  section: typeof NAV_SECTIONS[number];
  categories: SiteSection[];
};

const NAV_ITEMS: NavGroup[] = NAV_SECTIONS.map((sec) => ({
  name: SECTION_NAV_LABELS[sec],
  section: sec,
  categories: siteData.filter((s) => s.section === sec),
}));

const SECTION_PAGE_LINKS: Record<string, string> = {
  products: "/products",
  services: "/services",
  about: "/about",
  support: "/support",
  explore: "/explore",
};

const QUOTE_NAV = { name: "REQUEST A QUOTE", href: "/contact-us" };

const SECONDARY_LINKS = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Franchise", href: "/franchise-opportunities" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact-us" },
  { label: "Worldwide", href: "/worldwide" },
];

export default function Navbar() {
  const [searchValue, setSearchValue] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu = (name: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(name);
    const group = NAV_ITEMS.find((n) => n.name === name);
    if (group?.categories?.length) {
      setActiveCategory(group.categories[0].slug);
    } else {
      setActiveCategory(null);
    }
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
      setActiveCategory(null);
    }, 150);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const closeNav = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(null);
    setActiveCategory(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  const openSearch = () => {
    setSearchOpen(true);
    closeNav();
  };

  const closeSearch = () => setSearchOpen(false);

  const currentGroup = NAV_ITEMS.find((n) => n.name === activeMenu);
  const currentSection = currentGroup?.categories.find(
    (c) => c.slug === activeCategory
  );

  return (
    <header className="w-full bg-canvas sticky top-0 z-50 sticky-bar-shadow">

      {/* Utility bar */}
      <div className="utility-bar hidden sm:flex items-center justify-end px-5 sm:px-6 lg:px-8">
        <nav aria-label="Utility navigation" className="flex items-center gap-3 caption-sm text-ink">
          {SECONDARY_LINKS.slice(3).map((item, i, arr) => (
            <span key={item.label} className="flex items-center gap-3">
              <Link href={item.href} onClick={closeNav} className="link-md no-underline hover:underline text-xs">
                {item.label}
              </Link>
              {i < arr.length - 1 && <span className="text-hairline select-none">·</span>}
            </span>
          ))}
        </nav>
      </div>

      {/* Top Row */}
      <div className="w-full px-5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 hairline-bottom">

        <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1 lg:flex-none">
          <Logo href="/" priority onClick={closeNav} className="h-8 sm:h-10 lg:h-11 w-auto max-w-[140px] sm:max-w-none" />

          <div className="hidden sm:block h-9 w-px bg-hairline" />

          <div className="hidden sm:flex items-center gap-2">
            <Link href="/worldwide" onClick={closeNav} className="btn-sm bg-ink text-white gap-2 whitespace-nowrap hover:bg-[#333333]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
              </svg>
              <span className="hidden md:inline">Find Your Location</span>
              <span className="md:hidden">Location</span>
            </Link>

            <Link href="/franchise-opportunities" onClick={closeNav} className="btn-sm btn-secondary whitespace-nowrap">
              <span className="hidden lg:inline">Get Your Franchise Now</span>
              <span className="lg:hidden">Franchise</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
          <nav aria-label="Secondary navigation" className="hidden xl:flex items-center gap-1 caption-sm">
            {SECONDARY_LINKS.slice(0, 3).map((item, i, arr) => (
              <span key={item.label} className="flex items-center gap-1">
                <Link href={item.href} onClick={closeNav} className="link-md text-xs whitespace-nowrap">
                  {item.label}
                </Link>
                {i < arr.length - 1 && <span className="text-hairline mx-1 select-none">|</span>}
              </span>
            ))}
          </nav>

          <button
            type="button"
            onClick={openSearch}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-soft-cloud text-ink transition-colors hover:bg-hairline"
            aria-label="Open search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-soft-cloud transition"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6 text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-ink" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Primary Nav + Mega Menu (desktop) */}
      <div
        className="relative hidden lg:block"
        onMouseLeave={scheduleClose}
        onMouseEnter={cancelClose}
      >
        <nav aria-label="Primary navigation" className="primary-nav w-full px-4 xl:px-8 flex items-center justify-center gap-0.5 flex-wrap">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              href={SECTION_PAGE_LINKS[item.section] ?? `/${item.section}`}
              onMouseEnter={() => openMenu(item.name)}
              onClick={closeNav}
              className={`relative body-strong text-[11px] xl:text-[13px] tracking-wide px-2 xl:px-4 py-3 transition-colors whitespace-nowrap select-none ${
                activeMenu === item.name ? "nav-link-active" : "text-ink border-b-2 border-transparent"
              }`}
            >
              {item.name}
            </Link>
          ))}

          <Link
            href={QUOTE_NAV.href}
            onClick={closeNav}
            className="relative body-strong text-[11px] xl:text-[13px] tracking-wide px-2 xl:px-4 py-3 text-ink transition-colors whitespace-nowrap border-b-2 border-transparent"
          >
            {QUOTE_NAV.name}
          </Link>
        </nav>

        {activeMenu && currentGroup && currentGroup.categories.length > 0 && (
          <div className="absolute left-0 right-0 top-full z-50 flex hairline-top">
            <div className="bg-canvas border-r border-hairline py-2 shrink-0 overflow-y-auto w-60 max-h-[420px]">
              {currentGroup.categories.map((cat) => {
                const isActive = activeCategory === cat.slug;
                return (
                  <Link
                    key={cat.slug}
                    href={getNavSectionHref(cat.slug)}
                    onClick={closeNav}
                    onMouseEnter={() => setActiveCategory(cat.slug)}
                    className={`w-full text-left px-5 py-2.5 text-[13px] font-medium flex items-center justify-between transition-colors ${
                      isActive ? "bg-ink text-white" : "text-ink hover:bg-soft-cloud"
                    }`}
                  >
                    <span>{cat.title}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`w-3 h-3 shrink-0 ${isActive ? "opacity-100" : "opacity-0"}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                );
              })}
            </div>

            <div className="flex-1 py-8 px-10 bg-soft-cloud">
              {currentSection && (
                <>
                  <p className="text-mute text-xs mb-4 uppercase tracking-widest font-medium">
                    {currentSection.title}
                  </p>
                  <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-3">
                    {currentSection.items.map((item) => (
                      <Link
                        key={item.slug}
                        href={getNavItemHref(currentSection.slug, item.slug)}
                        onClick={closeNav}
                        className="text-ink text-[13px] font-medium hover:underline underline-offset-2 transition-colors leading-snug"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden hairline-top bg-canvas max-h-[calc(100vh-64px)] overflow-y-auto">
          <nav className="px-5 py-2 flex flex-col">
            {NAV_ITEMS.map((group) => (
              <div key={group.name} className="hairline-bottom">
                <div className="flex items-center justify-between">
                  <Link
                    href={SECTION_PAGE_LINKS[group.section] ?? `/${group.section}`}
                    onClick={closeNav}
                    className="flex-1 py-3 text-sm font-medium text-ink"
                  >
                    {group.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(mobileExpanded === group.name ? null : group.name)}
                    className="w-10 h-10 flex items-center justify-center text-ink"
                    aria-label={mobileExpanded === group.name ? `Collapse ${group.name}` : `Expand ${group.name}`}
                    aria-expanded={mobileExpanded === group.name}
                  >
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileExpanded === group.name ? "rotate-180" : ""}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                {mobileExpanded === group.name && (
                  <div className="pb-3 pl-2 flex flex-col gap-1">
                    {group.categories.map((cat) => (
                      <div key={cat.slug}>
                        <Link
                          href={getNavSectionHref(cat.slug)}
                          onClick={closeNav}
                          className="block py-2 text-sm font-medium text-ink"
                        >
                          {cat.title}
                        </Link>
                        <div className="pl-3 flex flex-col gap-1 mb-2">
                          {cat.items.slice(0, 6).map((item) => (
                            <Link
                              key={item.slug}
                              href={getNavItemHref(cat.slug, item.slug)}
                              onClick={closeNav}
                              className="py-1 text-xs text-mute hover:text-ink"
                            >
                              {item.name}
                            </Link>
                          ))}
                          {cat.items.length > 6 && (
                            <Link
                              href={getNavSectionHref(cat.slug)}
                              onClick={closeNav}
                              className="py-1 text-xs text-ink font-medium underline"
                            >
                              View all {cat.items.length} items →
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              href={QUOTE_NAV.href}
              onClick={closeNav}
              className="py-3 text-sm font-medium text-ink hairline-bottom"
            >
              {QUOTE_NAV.name}
            </Link>

            {SECONDARY_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeNav}
                className="py-3 text-sm text-mute hover:text-ink hairline-bottom"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 mb-4 flex flex-col sm:flex-row gap-2">
              <Link
                href="/worldwide"
                onClick={closeNav}
                className="btn-sm bg-ink text-white flex-1 justify-center gap-2 hover:bg-[#333333]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
                </svg>
                Find Your Location
              </Link>
              <Link
                href="/franchise-opportunities"
                onClick={closeNav}
                className="btn-sm btn-secondary flex-1 justify-center gap-1"
              >
                Get Your Franchise Now →
              </Link>
            </div>
          </nav>
        </div>
      )}

      <SearchOverlay
        open={searchOpen}
        query={searchValue}
        onQueryChange={setSearchValue}
        onClose={closeSearch}
      />
    </header>
  );
}
