"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const LibrarySearch = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(queryParam);

  useEffect(() => {
    setQuery(queryParam);
  }, [queryParam]);

  const handleChange = (value: string) => {
    setQuery(value);

    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }

    const queryString = params.toString();
    router.replace(queryString ? `/?${queryString}` : "/", { scroll: false });
  };

  return (
    <form
      role="search"
      action="/"
      method="get"
      className="library-search-wrapper"
      onSubmit={(event) => event.preventDefault()}
    >
      <Search
        className="ml-3 size-4 shrink-0 text-[var(--text-muted)]"
        aria-hidden="true"
      />
      <input
        type="search"
        name="q"
        value={query}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Search by title or author"
        aria-label="Search books by title or author"
        className="library-search-input"
      />
    </form>
  );
};

export default LibrarySearch;
