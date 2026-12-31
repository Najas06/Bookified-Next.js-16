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
import { useAuth } from "@clerk/nextjs";
import { toast } from "sonner";
import { checkBookExists, createBook, saveBookSegments } from "@/lib/actions/book.action";
import { useRouter } from "next/navigation";
import { parsePDFFile } from "@/lib/utils";
import { upload } from "@vercel/blob/client";

const UploadForm = () => {
  const form = useForm<BookUploadFormValues>({
    resolver: zodResolver(UploadSchema),
    defaultValues: {
      title: "",
      author: "",
      persona: DEFAULT_VOICE,
      pdfFile: undefined,
      coverImage: undefined,
    },
  });

  const { isSubmitting } = form.formState;
  const { userId } = useAuth();
  const router = useRouter();

  const onSubmit = async (data: BookUploadFormValues) => {
    if (!userId) {
      toast.error("Please login to upload books");
      return;
    }

    //PostHog -> Track Book Uploads...
    try {
      const existsCheck = await checkBookExists(data.title);
      if (existsCheck.exists && existsCheck.book) {
        toast.info("Book with same title already exists");
        form.reset();
        router.push(`/books/${existsCheck.book.slug}`);
        return;
      }
      const fileTitle = data.title.replace(/\s+/g, "-").toLowerCase();
      const pdfFile = data.pdfFile;
      const parsedPDF = await parsePDFFile(pdfFile);

      if (parsedPDF.content.length === 0) {
        toast.error(
          "Failed to parse PDF. Please try again with different file.",
        );
        return;
      }

      const uploadPdfBlob = await upload(fileTitle, pdfFile, {
        access: "public",
        handleUploadUrl: "/api/upload",
        contentType: "application/pdf",
      });

      let coverUrl: string;
      let coverBlobKey: string;

      if (data.coverImage) {
        const coverFile = data.coverImage;
        const uploadedCoverBlob = await upload(
          `${fileTitle}_cover.png`,
          coverFile,
          {
            access: "public",
            handleUploadUrl: "/api/upload",
            contentType: coverFile.type,
          },
        );
        coverUrl = uploadedCoverBlob.url;
        coverBlobKey = uploadedCoverBlob.pathname;
      } else {
        const response = await fetch(parsedPDF.cover);
        const blob = await response.blob();

        const uploadedCoverBlob = await upload(`${fileTitle}_cover.png`, blob, {
          access: "public",
          handleUploadUrl: "/api/upload",
          contentType: "image/png",
        });
        coverUrl = uploadedCoverBlob.url;
        coverBlobKey = uploadedCoverBlob.pathname;
      }

      const book = await createBook({
        clerkId: userId,
        title: data.title,
        author: data.author,
        persona: data.persona,
        fileURL: uploadPdfBlob.url,
        fileBlobKey: uploadPdfBlob.pathname,
        coverURL: coverUrl,
        coverBlobKey,
        fileSize: pdfFile.size,
      });

      if (!book.success) {
        toast.error(book.error || "Failed to create book");
        return;
      }

      const segments = await saveBookSegments(book.data._id,userId,parsedPDF.content)

      if(!segments.success){
        toast.error('failed to save book segments')
        throw new Error('Failed to save book Segments')
      }
      form.reset()
      router.push('/')
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload book, please try again later");
    }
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
            name="pdfFile"
            label="Upload Book PDF"
            acceptTypes={ACCEPTED_PDF_TYPES}
            icon={Upload}
            placeholder="Click to upload PDF"
            hint="PDF file (max 50MB)"
            disabled={isSubmitting}
          />

          <FileUpload
            control={form.control}
            name="coverImage"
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
            name="persona"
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
