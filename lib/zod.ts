import { z } from "zod";

import {
  ACCEPTED_IMAGE_TYPES,
  ACCEPTED_PDF_TYPES,
  MAX_FILE_SIZE,
  MAX_IMAGE_SIZE,
} from "@/lib/constants";

export const UploadSchema = z.object({
  pdf: z
    .instanceof(File, { message: "Please select a PDF file" })
    .refine(
      (file) => file.size <= MAX_FILE_SIZE,
      "PDF file must be 50MB or smaller",
    )
    .refine(
      (file) => ACCEPTED_PDF_TYPES.includes(file.type),
      "Only PDF files are accepted",
    ),
  cover: z
    .instanceof(File)
    .optional()
    .refine(
      (file) => !file || file.size <= MAX_IMAGE_SIZE,
      "Cover image must be 10MB or smaller",
    )
    .refine(
      (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
      "Only JPG, PNG, and WebP images are accepted",
    ),
  title: z.string().trim().min(1, "Title is required"),
  author: z.string().trim().min(1, "Author name is required"),
  voice: z.string().min(1, "Please choose an assistant voice"),
});

export type UploadFormValues = z.infer<typeof UploadSchema>;
