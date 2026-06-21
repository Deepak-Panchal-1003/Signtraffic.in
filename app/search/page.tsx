import Link from "next/link";
import PageShell from "@/app/components/PageShell";
import SearchCard from "@/app/components/SearchCard";
import { searchSite } from "@/data/search-index";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = searchSite(query);

  return (
    <PageShell>
      <section className="flex flex-col gap-6 max-w-3xl">
        <h1 className="heading-xl">Search</h1>
        <SearchCard initialQuery={query} />
        {query ? (
          <p className="body-md text-mute">
            {results.length > 0
              ? `${results.length} result${results.length === 1 ? "" : "s"} for “${query}”`
              : `No results found for “${query}”`}
          </p>
        ) : (
          <p className="body-md text-mute">
            Enter a product, service, or topic to find pages across the site.
          </p>
        )}
      </section>

      {query && results.length > 0 && (
        <section className="grid gap-3 sm:grid-cols-2 max-w-4xl">
          {results.map((result) => (
            <Link
              key={result.href}
              href={result.href}
              className="search-card block p-4 sm:p-5 transition-colors hover:bg-soft-cloud"
            >
              <p className="caption-sm uppercase tracking-wide text-mute mb-1">{result.category}</p>
              <h2 className="body-strong text-base sm:text-lg">{result.title}</h2>
              {result.description && (
                <p className="caption-md mt-2 line-clamp-2">{result.description}</p>
              )}
            </Link>
          ))}
        </section>
      )}

      {query && results.length === 0 && (
        <section className="search-card p-5 sm:p-6 max-w-2xl">
          <p className="body-md text-mute mb-4">
            Try searching for signs, banners, digital displays, installation, or contact.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Pylon Signs", "Channel Letters", "Digital Signage", "Vehicle Wraps", "Contact"].map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="filter-chip"
              >
                {term}
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
