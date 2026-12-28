'use client'
import useVapi from "@/hooks/useVapi";
import { IBook } from "@/types";
import { Mic, MicOff } from "lucide-react";
import Image from "next/image";
import React from "react";
import Transcript from "@/components/Transcript";

const VapiControls = ({ book }: { book: IBook }) => {
  const {
    status,
    isActive,
    messages,
    currentMessage,
    currentUserMessage,
    duration,
    start,
    stop,
    // clearErrors,
  } = useVapi(book);
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <section className="vapi-header-card">
        <div className="vapi-cover-wrapper">
          <Image
            src={book.coverURL}
            alt={book.title}
            width={120}
            height={180}
            className="h-[170px] w-[120px] rounded-lg object-cover"
            style={{ boxShadow: "var(--shadow-book)" }}
          />
          <div className="vapi-mic-wrapper">
            {isActive && (status === "speaking" || status === "thinking") && (
              <span className="vapi-pulse-ring pointer-events-none" />
            )}
            <button
              onClick={isActive ? stop : start}
              disabled={status === "connecting"}
              type="button"
              className={`vapi-mic-btn shadow-[var(--shadow-soft-md)] ${
                isActive ? "vapi-mic-btn-active" : "vapi-mic-btn-inactive"
              }`}
              aria-label={
                isActive ? "Stop voice conversation" : "Start voice conversation"
              }
            >
              {isActive ? (
                <Mic className="size-6 text-[var(--text-primary)]" />
              ) : (
                <MicOff className="size-6 text-[var(--text-primary)]" />
              )}
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#212a3b] sm:text-3xl">
              {book.title}
            </h1>
            <p className="mt-1 text-base text-[var(--text-secondary)]">
              by {book.author}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="vapi-status-indicator">
              <span className="vapi-status-dot vapi-status-dot-ready" />
              <span className="vapi-status-text">Ready</span>
            </div>
            <div className="vapi-badge-ai">
              <span className="vapi-badge-ai-text">
                Voice: {book.persona ?? "Default"}
              </span>
            </div>
            <div className="vapi-badge-ai">
              <span className="vapi-badge-ai-text">0:00/15:00</span>
            </div>
          </div>
        </div>
      </section>

      <div className="vapi-transcript-wrapper">
        <Transcript
          messages={messages}
          currentMessage={currentMessage}
          currentUserMessage={currentUserMessage}
        />
      </div>
    </div>
  );
};

export default VapiControls;
