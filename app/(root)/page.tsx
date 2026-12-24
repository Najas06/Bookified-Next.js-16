import BookCard from "@/components/BookCard";
import LibraryHero from "@/components/LibraryHero";
import { getAllBooks } from "@/lib/actions/book.action";
// import { sampleBooks } from "@/lib/constants";

const page = async () => {
  const bookResults = await getAllBooks();
  const books = bookResults?.success ? (bookResults.data ?? []) : [];
  return (
    <main className="min-h-screen pb-18 pt-[var(--navbar-height)]">
      <LibraryHero />
      <div className="wrapper pt-10">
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
      </div>
    </main>
  );
};

export default page;
