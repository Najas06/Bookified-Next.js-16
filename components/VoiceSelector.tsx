"use client";

import { useId } from "react";

import type { VoiceSelectorProps } from "@/types";
import { voiceCategories, voiceOptions } from "@/lib/constants";
import { cn } from "@/lib/utils";

type VoiceKey = keyof typeof voiceOptions;

const VoiceSelector = ({
  value,
  onChange,
  disabled,
  className,
  ...rest
}: VoiceSelectorProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "className">) => {
  const groupName = useId();

  return (
    <div className={cn("space-y-5", className)} {...rest}>
      {Object.entries(voiceCategories).map(([category, voiceKeys]) => {
        const headingId = `${groupName}-${category}-heading`;
        const categoryLabel = `${category.charAt(0).toUpperCase()}${category.slice(1)}`;

        return (
          <div key={category} className="space-y-3">
            <p
              id={headingId}
              className="text-base font-semibold text-[var(--text-primary)]"
            >
              {categoryLabel} Voices
            </p>
            <div
              role="radiogroup"
              aria-labelledby={headingId}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {voiceKeys.map((voiceKey) => {
                const voice = voiceOptions[voiceKey as VoiceKey];
                if (!voice) return null;

                const isSelected = value === voiceKey;

                return (
                  <label
                    key={voiceKey}
                    className={cn(
                      "voice-selector-option !h-full !justify-start has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-brand)] has-[:focus-visible]:ring-offset-2",
                      isSelected
                        ? "voice-selector-option-selected"
                        : "voice-selector-option-default",
                      disabled && "voice-selector-option-disabled",
                    )}
                  >
                    <input
                      type="radio"
                      name={groupName}
                      value={voiceKey}
                      checked={isSelected}
                      onChange={() => onChange(voiceKey)}
                      disabled={disabled}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                        isSelected
                          ? "border-[var(--color-brand)] bg-[var(--color-brand)]"
                          : "border-[#b9a78e] bg-white",
                      )}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>
                    <span className="min-w-0 text-left">
                      <span className="block font-serif text-lg font-semibold leading-6 text-[var(--text-primary)]">
                        {voice.name}
                      </span>
                      <span className="mt-0.5 block text-sm leading-5 text-[var(--text-secondary)]">
                        {voice.description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VoiceSelector;
