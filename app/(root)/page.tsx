import BookCard from "@/components/BookCard";
import LibraryHero from "@/components/LibraryHero";
import { getAllBooks } from "@/lib/actions/book.action";
import { Suspense } from "react";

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

const BooksGrid = async () => {
  const bookResults = await getAllBooks();
  const books = bookResults?.success ? (bookResults.data ?? []) : [];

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

const page = () => {
  return (
    <main className="min-h-screen pb-18 pt-[var(--navbar-height)]">
      <LibraryHero />
      <div className="wrapper pt-10">
        <Suspense fallback={<BooksGridSkeleton />}>
          <BooksGrid />
        </Suspense>
      </div>
    </main>
  );
};

export default page;
