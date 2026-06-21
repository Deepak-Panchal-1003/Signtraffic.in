"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type SearchCardProps = {
  initialQuery?: string;
  autoFocus?: boolean;
};

export default function SearchCard({ initialQuery = "", autoFocus = false }: SearchCardProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="search-card w-full max-w-2xl">
      <div className="flex items-center gap-3 px-5 sm:px-6 py-4 sm:py-5">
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
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, services, and more"
          className="search-card-input flex-1 min-w-0"
          aria-label="Search"
          autoFocus={autoFocus}
        />
      </div>
    </form>
  );
}
