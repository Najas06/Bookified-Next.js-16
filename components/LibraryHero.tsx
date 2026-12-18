import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: "1",
    title: "Upload PDF",
    description: "Add your book file",
  },
  {
    number: "2",
    title: "AI Processing",
    description: "We analyze the content",
  },
  {
    number: "3",
    title: "Voice Chat",
    description: "Discuss with AI",
  },
];

const LibraryHero = () => {
  return (
    <section className="w-full px-5 pb-10  sm:px-6 lg:px-[30px] mb-10 md:mb-16">
      <div className="mx-auto w-full max-w-[1630px]">
        <div className="flex min-h-[452px] w-full flex-col items-center overflow-hidden rounded-[14px] bg-[#f3e4c7] px-6 py-10 sm:px-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_320px] lg:items-center lg:gap-8 lg:px-12 lg:py-9 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,1.15fr)_340px] xl:gap-10">
          {/* Left: heading, description, CTA */}
          <div className="z-10 flex w-full max-w-[540px] flex-col items-center text-center lg:-translate-y-4 lg:items-start lg:text-left">
            <h1 className="font-serif text-[38px] font-semibold leading-[1.05] tracking-[-0.02em] text-black sm:text-[44px] lg:text-[48px]">
              Your Library
            </h1>
            <p className="mt-5 max-w-[540px] text-base leading-[1.45] text-[#3d485e] sm:text-lg lg:mt-[30px] lg:text-[21.5px] lg:leading-[30px]">
              Convert your books into interactive AI conversations. Listen,
              learn, and discuss your favorite reads.
            </p>
            <Link
              href="/books/new"
              className="mt-9 inline-flex h-[64px] w-full items-center justify-center gap-4 rounded-[10px] bg-white px-7 font-serif text-xl font-semibold text-black transition-all hover:bg-gray-50 hover:shadow-[var(--shadow-soft)] sm:w-auto sm:text-2xl lg:mt-12 lg:h-[78px] lg:px-[30px] lg:text-[26px]"
            >
              <Plus className="size-7 shrink-0" strokeWidth={2} />
              <span>Add new book</span>
            </Link>
          </div>

          {/* Center: vintage books and globe illustration */}
          <div className="flex w-full items-center justify-center">
            <Image
              src="/assets/hero-illustration.png"
              alt="Vintage books, an open book, a globe, and a reading lamp"
              width={491}
              height={352}
              className="h-auto w-full max-w-[540px] object-contain"
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
          </div>

          {/* Right: three-step card */}
          <div className="flex min-h-[300px] w-full max-w-[340px] flex-col justify-start gap-9 rounded-[10px] bg-white px-6 pb-12 pt-6 shadow-[0_8px_24px_rgba(33,42,59,0.07)]">
            {steps.map((step) => (
              <div key={step.number} className="flex items-center gap-2.5">
                <div className="flex size-[50px] shrink-0 items-center justify-center rounded-full border border-[#d8d8d8] text-xl text-black">
                  {step.number}
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold leading-6 text-black">
                    {step.title}
                  </h2>
                  <p className="mt-0.5 text-[17px] leading-6 text-[#3d485e]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LibraryHero;
