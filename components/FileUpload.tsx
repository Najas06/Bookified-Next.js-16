"use client";

import { useRef, useState } from "react";
import { X } from "lucide-react";
import type { FieldValues } from "react-hook-form";

import type { FileUploadFieldProps } from "@/types";
import { cn } from "@/lib/utils";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const FileUpload = <T extends FieldValues>({
  control,
  name,
  label,
  acceptTypes,
  disabled,
  icon: Icon,
  placeholder,
  hint,
}: FileUploadFieldProps<T>) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const openFileDialog = () => {
    if (disabled) return;
    inputRef.current?.click();
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const fieldValue: unknown = field.value;
        const file = fieldValue instanceof File ? fieldValue : undefined;

        const handleRemove = (event: React.MouseEvent<HTMLButtonElement>) => {
          event.preventDefault();
          event.stopPropagation();
          if (disabled) return;
          field.onChange(undefined);
          if (inputRef.current) {
            inputRef.current.value = "";
          }
        };

        const handleInputChange = (
          event: React.ChangeEvent<HTMLInputElement>,
        ) => {
          const selectedFile = event.target.files?.[0];
          field.onChange(selectedFile);
        };

        const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
          event.preventDefault();
          setIsDragging(false);
          if (disabled) return;
          const droppedFile = event.dataTransfer.files?.[0];
          if (droppedFile) {
            field.onChange(droppedFile);
            if (inputRef.current) {
              inputRef.current.value = "";
            }
          }
        };

        const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openFileDialog();
          }
        };

        return (
          <FormItem>
            <FormLabel className="form-label leading-7">{label}</FormLabel>
            <FormControl>
              <div
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-label={file ? `${label}: ${file.name}` : placeholder}
                aria-disabled={disabled || undefined}
                onClick={openFileDialog}
                onKeyDown={handleKeyDown}
                onDragOver={(event) => {
                  event.preventDefault();
                  if (!disabled) setIsDragging(true);
                }}
                onDragLeave={(event) => {
                  if (
                    event.currentTarget.contains(event.relatedTarget as Node)
                  ) {
                    return;
                  }
                  setIsDragging(false);
                }}
                onDrop={handleDrop}
                className={cn(
                  "upload-dropzone border-2 border-dashed border-[var(--border-medium)] px-4 text-center outline-none focus-visible:border-[var(--color-brand)] focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]/30",
                  file && "upload-dropzone-uploaded border-[var(--color-brand)]/50 hover:bg-[#f3e4c7]",
                  isDragging &&
                    !disabled &&
                    "border-[var(--color-brand)] bg-[var(--accent-light)]",
                  disabled && "pointer-events-none opacity-60",
                )}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept={acceptTypes.join(",")}
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                  disabled={disabled}
                  onChange={handleInputChange}
                />

                <Icon className="upload-dropzone-icon" aria-hidden="true" />

                {file ? (
                  <>
                    <div className="flex max-w-full items-center justify-center gap-2">
                      <p className="upload-dropzone-text max-w-[260px] truncate">
                        {file.name}
                      </p>
                      <button
                        type="button"
                        className="upload-dropzone-remove shrink-0"
                        aria-label={`Remove ${file.name}`}
                        disabled={disabled}
                        onClick={handleRemove}
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="upload-dropzone-hint">Click to change file</p>
                  </>
                ) : (
                  <>
                    <p className="upload-dropzone-text">{placeholder}</p>
                    <p className="upload-dropzone-hint">{hint}</p>
                  </>
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};

export default FileUpload;
