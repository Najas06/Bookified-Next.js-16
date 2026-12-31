import BookCard from "@/components/BookCard";
import LibraryHero from "@/components/LibraryHero";
import LibrarySearch from "@/components/LibrarySearch";
import { getAllBooks } from "@/lib/actions/book.action";
import { Suspense } from "react";

type HomePageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

const BooksGridSkeleton = () => (
  <div className="library-books-grid" aria-hidden="true">
    {Array.from({ length: 10 }).map((_, index) => (
      <div key={index} className="flex flex-col gap-3">
        <div className="book-card-cover-wrapper animate-pulse" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-[var(--bg-secondary)]" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-[var(--bg-secondary)]" />
      </div>
    ))}
  </div>
);

const SearchFallback = () => (
  <div className="library-search-wrapper" aria-hidden="true">
    <input
      disabled
      className="library-search-input"
      placeholder="Search by title or author"
      aria-label="Search books by title or author"
    />
  </div>
);

const BooksGrid = async ({ searchParams }: HomePageProps) => {
  const params = await searchParams;
  const search = typeof params.q === "string" ? params.q.trim() : "";
  const bookResults = await getAllBooks(search || undefined);
  const books = bookResults?.success ? (bookResults.data ?? []) : [];

  if (books.length === 0) {
    return (
      <div className="library-empty-card text-center">
        <h3 className="section-title mb-2">
          {search ? "No books found" : "No books yet"}
        </h3>
        <p className="text-[var(--text-secondary)]">
          {search
            ? `No books match "${search}". Try a different title or author.`
            : "Upload your first book to start building your library."}
        </p>
      </div>
    );
  }

  return (
    <div className="library-books-grid">
      {books.map((book) => (
        <BookCard
          key={book._id}
          title={book.title}
          author={book.author}
          coverURL={book.coverURL}
          slug={book.slug}
        />
      ))}
    </div>
  );
};

const page = ({ searchParams }: HomePageProps) => {
  return (
    <main className="min-h-screen pb-18 pt-[var(--navbar-height)]">
      <LibraryHero />
      <div className="wrapper pt-10">
        <div className="library-filter-bar">
          <h2 className="section-title">Recent Books</h2>
          <Suspense fallback={<SearchFallback />}>
            <LibrarySearch />
          </Suspense>
        </div>
        <Suspense fallback={<BooksGridSkeleton />}>
          <BooksGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
};

export default page;
