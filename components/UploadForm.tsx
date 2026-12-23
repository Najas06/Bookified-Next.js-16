"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Image as ImageIcon, Upload } from "lucide-react";
import { useForm } from "react-hook-form";

import type { BookUploadFormValues } from "@/types";
import {
  ACCEPTED_IMAGE_TYPES,
  ACCEPTED_PDF_TYPES,
  DEFAULT_VOICE,
} from "@/lib/constants";
import { UploadSchema } from "@/lib/zod";
import FileUpload from "@/components/FileUpload";
import InputField from "@/components/InputField";
import LoadingOverlay from "@/components/LoadingOverlay";
import VoiceSelector from "@/components/VoiceSelector";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const UploadForm = () => {
  const form = useForm<BookUploadFormValues>({
    resolver: zodResolver(UploadSchema),
    defaultValues: {
      title: "",
      author: "",
      voice: DEFAULT_VOICE,
    },
  });

  const { isSubmitting } = form.formState;

  const onSubmit = async (values: BookUploadFormValues) => {
    // TODO: Wire this up to the book creation pipeline when the backend is ready.
    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log("Book upload submitted:", {
      title: values.title,
      author: values.author,
      voice: values.voice,
      pdf: values.pdf.name,
      cover: values.cover?.name,
    });
  };

  return (
    <>
      {isSubmitting && <LoadingOverlay />}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8"
          aria-busy={isSubmitting}
          noValidate
        >
          <FileUpload
            control={form.control}
            name="pdf"
            label="Upload Book PDF"
            acceptTypes={ACCEPTED_PDF_TYPES}
            icon={Upload}
            placeholder="Click to upload PDF"
            hint="PDF file (max 50MB)"
            disabled={isSubmitting}
          />

          <FileUpload
            control={form.control}
            name="cover"
            label="Upload Cover Image"
            acceptTypes={ACCEPTED_IMAGE_TYPES}
            icon={ImageIcon}
            placeholder="Click to upload cover image"
            hint="Leave empty to auto-generate from PDF"
            disabled={isSubmitting}
          />

          <InputField
            control={form.control}
            name="title"
            label="Title"
            placeholder="ex: Rich Dad Poor Dad"
            disabled={isSubmitting}
          />

          <InputField
            control={form.control}
            name="author"
            label="Author Name"
            placeholder="ex: Robert Kiyosaki"
            disabled={isSubmitting}
          />

          <FormField
            control={form.control}
            name="voice"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="form-label leading-7">
                  Choose Assistant Voice
                </FormLabel>
                <FormControl>
                  <VoiceSelector
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button
            type="submit"
            className="form-btn disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isSubmitting}
          >
            Begin Synthesis
          </button>
        </form>
      </Form>
    </>
  );
};

export default UploadForm;
