"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const steps = [
  "Uploading your book...",
  "Processing the PDF...",
  "Generating the cover...",
  "Preparing your interview...",
];

const LoadingOverlay = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((previous) =>
        previous < steps.length - 1 ? previous + 1 : previous,
      );
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="loading-wrapper"
      role="status"
      aria-live="polite"
      aria-label="Synthesizing your book"
    >
      <div className="loading-shadow-wrapper max-w-[calc(100vw-2rem)] bg-[var(--bg-secondary)] shadow-[var(--shadow-soft-lg)]">
        <div className="loading-shadow">
          <Loader2
            className="loading-animation h-12 w-12 text-[#663820]"
            aria-hidden="true"
          />
          <h2 className="loading-title">Synthesizing your book</h2>
          <div className="loading-progress">
            {steps.map((step, index) => {
              const isActive = index <= currentStep;

              return (
                <div key={step} className="loading-progress-item">
                  <span
                    className={
                      isActive
                        ? "loading-progress-status"
                        : "loading-progress-status opacity-30"
                    }
                  />
                  <span
                    className={
                      isActive
                        ? "font-medium text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] opacity-60"
                    }
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
