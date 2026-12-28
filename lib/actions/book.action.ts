'use server'
import { connectToDatabase } from "@/database/mongoose";
import { CreateBook, TextSegment } from "@/types";
import { escapeRegex, generateSlug, serializeData } from "../utils";
import Book from "@/database/models/book.model";
import BookSegment from "@/database/models/book-segment.model";
import { io } from "next/cache";

export const getAllBooks = async()=>{

  try {
    //await io();
    await connectToDatabase()
    const books = await Book.find().sort({createdAt:-1}).lean()
    return{
      success:true,
      data:serializeData(books)
    }
  } catch (e) {
    console.error('Error connection to database', e)
  }
}


export const getBookBySlug = async (slug: string) => {
  try {
    //await io();
    await connectToDatabase();
    const book = await Book.findOne({ slug }).lean();
    if (!book) {
      return {
        success: false,
        data: null,
      };
    }
    return {
      success: true,
      data: serializeData(book),
    };
  } catch (error) {
    console.error("Error fetching book by slug", error);
    return {
      success: false,
      data: null,
      error,
    };
  }
};

export const checkBookExists = async (title: string) => {
  try {
    await connectToDatabase();
    const slug = generateSlug(title);
    const existingBook = await Book.findOne({ slug }).lean();
    if (existingBook) {
      return {
        exists: true,
        book: serializeData(existingBook),
      };
    }
    return {
      exists:false
    }
  } catch (error) {
    console.error("Error checking book exist", error);
    return {
      exists: false,
      error: error,
    };
  }
};

export const createBook = async (data: CreateBook) => {
  try {
    await connectToDatabase();

    const slug = generateSlug(data.title);
    const existingBook = await Book.findOne({ slug }).lean();
    if (existingBook) {
      return {
        success: true,
        data: serializeData(existingBook),
        alreadyExists: true,
      };
    }

    //check subscription limitbefore creating a book
    const book = await Book.create({
      ...data,
      slug,
      totalSegments: 0,
    });
    return {
      success: true,
      data: serializeData(book),
    };
  } catch (error) {
    console.log("Error creating book:", error);
    return { success: false, error: "Failed to create book" };
  }
};

export const searchBookSegments = async (
  bookId: string,
  query: string,
  limit: number = 3,
) => {
  try {
    await connectToDatabase();

    const trimmedQuery = query?.trim();
    if (!bookId || !trimmedQuery) {
      return {
        success: false,
        data: [],
        error: "Book ID and query are required",
      };
    }

    const safeLimit = Math.max(1, Math.min(limit, 10));

    let segments;
    try {
      segments = await BookSegment.find(
        { bookId, $text: { $search: trimmedQuery } },
        {
          content: 1,
          segmentIndex: 1,
          pageNumber: 1,
          score: { $meta: "textScore" },
        },
      )
        .sort({ score: { $meta: "textScore" } })
        .limit(safeLimit)
        .lean();
    } catch (error) {
      // Fall back to a regex search if the text index is not available
      const message = error instanceof Error ? error.message : String(error);
      if (!message.toLowerCase().includes("text index")) {
        throw error;
      }

      const terms = trimmedQuery
        .split(/\s+/)
        .map(escapeRegex)
        .filter(Boolean);

      segments = await BookSegment.find({
        bookId,
        $or: terms.map((term) => ({
          content: { $regex: term, $options: "i" },
        })),
      })
        .limit(safeLimit)
        .lean();
    }

    return {
      success: true,
      data: serializeData(segments),
    };
  } catch (error) {
    console.error("Error searching book segments", error);
    return {
      success: false,
      data: [],
      error,
    };
  }
};

export const saveBookSegments = async (
  bookId: string,
  clerkId: string,
  segments: TextSegment[],
) => {
  try {
    await connectToDatabase();
    console.log("saving book segments");

    const segmentsToInsert = segments.map(
      ({ text, segmentIndex, pageNumber, wordCount }) => ({
        clerkId,
        bookId,
        content: text,
        segmentIndex,
        pageNumber,
        wordCount,
      }),
    );

    await BookSegment.insertMany(segmentsToInsert);
    await Book.findByIdAndUpdate(bookId, {
      totalSegments: segments.length,
    });

    console.log("Book segments saved successfully");
    return {
      success: true,
      data: {
        segmentsCreated: segments.length,
      },
    };
  } catch (error) {
    console.error("Error saving book segments", error);
    await BookSegment.deleteMany({ bookId });
    await Book.findByIdAndDelete(bookId);
    console.log(
      "Deleted Book Segments and book due to failure to save segments",
    );
    return{
      success:false ,
      error:error
    }
  }
};
