import { auth } from "@clerk/nextjs/server";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getBookBySlug } from "@/lib/actions/book.action";
import VapiControls from "@/components/VapiControls";

const BookContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const { slug } = await params;
  const result = await getBookBySlug(slug);

  if (!result.success || !result.data) {
    redirect("/");
  }

  const book = result.data;

  return (
    <main className="book-page-container">
      <Link href="/" className="back-btn-floating" aria-label="Back to library">
        <ArrowLeft className="size-5" />
      </Link>
      <VapiControls book={book} />
    </main>
  );
};

const BookPage = ({ params }: { params: Promise<{ slug: string }> }) => {
  return (
    <Suspense
      fallback={<main className="book-page-container" aria-hidden="true" />}
    >
      <BookContent params={params} />
    </Suspense>
  );
};

export default BookPage;
