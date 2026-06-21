"use client";

import { searchSite } from "@/data/search-index";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";

const POPULAR_SEARCHES = [
  "Pylon Signs",
  "Channel Letters",
  "Digital Signage",
  "Vehicle Wraps",
  "Building Signs",
  "Contact",
];

type SearchOverlayProps = {
  open: boolean;
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
};

export default function SearchOverlay({
  open,
  query,
  onQueryChange,
  onClose,
}: SearchOverlayProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const trimmedQuery = query.trim();
  const results = useMemo(
    () => (trimmedQuery ? searchSite(trimmedQuery) : []),
    [trimmedQuery]
  );

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const goToSearchPage = () => {
    if (!trimmedQuery) return;
    router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 sm:px-6 pt-20 sm:pt-24 pb-8"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <button
        type="button"
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-label="Close search"
      />

      <div className="search-card relative w-full max-w-2xl max-h-[min(70vh,640px)] flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 px-5 sm:px-6 py-4 sm:py-5 border-b border-hairline shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-mute shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                goToSearchPage();
              }
            }}
            placeholder="Search products, services, and more"
            className="search-card-input flex-1 min-w-0"
            aria-label="Search"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-soft-cloud text-ink transition-colors hover:bg-hairline shrink-0"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 sm:py-5">
          {!trimmedQuery && (
            <div>
              <p className="caption-sm uppercase tracking-widest text-mute mb-3">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((term) => (
                  <Link
                    key={term}
                    href={`/search?q=${encodeURIComponent(term)}`}
                    onClick={onClose}
                    className="filter-chip"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {trimmedQuery && results.length > 0 && (
            <ul className="flex flex-col gap-2">
              {results.slice(0, 8).map((result) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    onClick={onClose}
                    className="search-result-card block"
                  >
                    <p className="caption-sm uppercase tracking-wide text-mute mb-0.5">{result.category}</p>
                    <p className="body-strong text-sm sm:text-base">{result.title}</p>
                    {result.description && (
                      <p className="caption-md mt-1 line-clamp-1">{result.description}</p>
                    )}
                  </Link>
                </li>
              ))}
              {results.length > 8 && (
                <li className="pt-1">
                  <Link
                    href={`/search?q=${encodeURIComponent(trimmedQuery)}`}
                    onClick={onClose}
                    className="body-strong text-sm text-ink underline underline-offset-2"
                  >
                    View all {results.length} results →
                  </Link>
                </li>
              )}
            </ul>
          )}

          {trimmedQuery && results.length === 0 && (
            <div className="text-center py-6">
              <p className="body-md text-mute mb-4">
                No results for “{trimmedQuery}”. Try another term.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {POPULAR_SEARCHES.slice(0, 4).map((term) => (
                  <Link
                    key={term}
                    href={`/search?q=${encodeURIComponent(term)}`}
                    onClick={onClose}
                    className="filter-chip"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
