import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: 1,
    title: "Upload PDF",
    description: "Add your book file",
  },
  {
    number: 2,
    title: "AI Processing",
    description: "We analyze the content",
  },
  {
    number: 3,
    title: "Voice Chat",
    description: "Discuss with AI",
  },
];

const LibraryHero = () => {
  return (
    <section className="library-hero" aria-labelledby="library-hero-title">
      <div className="library-hero__card">
        <div className="library-hero__content">
          <h1 id="library-hero-title" className="library-hero__title">
            Your Library
          </h1>
          <p className="library-hero__description">
            <span className="library-hero__description-line">
              Convert your books into interactive AI conversations.
            </span>{" "}
            <span className="library-hero__description-line">
              Listen, learn, and discuss your favorite reads.
            </span>
          </p>
          <Link href="/books/new" className="library-hero__cta">
            <Plus
              className="library-hero__cta-icon"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Add new book</span>
          </Link>
        </div>

        <figure className="library-hero__art">
          <Image
            src="/assets/hero-books-globe.png"
            alt="Vintage books, an open book, a globe, and a reading lamp"
            width={422}
            height={352}
            className="library-hero__image"
            sizes="(max-width: 1100px) 70vw, 393px"
          />
        </figure>

        <aside className="library-hero__steps" aria-label="How it works">
          <ol className="library-hero__steps-list">
            {steps.map((step) => (
              <li key={step.number} className="library-hero__step">
                <span className="library-hero__step-number" aria-hidden="true">
                  {step.number}
                </span>
                <div className="library-hero__step-copy">
                  <h2 className="library-hero__step-title">{step.title}</h2>
                  <p className="library-hero__step-description">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
};

export default LibraryHero;
