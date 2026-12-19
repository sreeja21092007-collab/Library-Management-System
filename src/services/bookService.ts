import { DatabaseHelper } from '../database/databaseHelper';
import { BookRecord, ServiceResult } from '../types';

export interface BookFormInput {
  id?: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publisher: string;
  publicationYear: number;
  totalCopies: number;
  availableCopies: number;
}

export const BOOK_CATEGORIES = [
  'Computer Science',
  'Software Engineering',
  'Literature',
  'Architecture',
  'History',
  'Science',
  'Philosophy',
  'Mathematics',
  'Economics',
  'Art & Design',
];

export class BookService {
  private db = DatabaseHelper.getInstance();

  getAll(): BookRecord[] {
    return this.db.getAllBooks();
  }

  getById(id: number): BookRecord | null {
    return this.db.getBookById(id);
  }

  search(query: string, category?: string, availability?: string): BookRecord[] {
    return this.db.searchBooks(query, category, availability);
  }

  private validate(input: BookFormInput): string | null {
    const currentYear = new Date().getFullYear();
    if (!input.title.trim()) return 'Book title is required.';
    if (!input.author.trim()) return 'Author name is required.';
    if (!input.isbn.trim()) return 'ISBN is required.';
    const cleanIsbn = DatabaseHelper.normalizeIsbn(input.isbn);
    if (cleanIsbn.length < 10 || cleanIsbn.length > 13) {
      return 'ISBN must contain 10 to 13 valid digits.';
    }
    if (!input.category.trim()) return 'Category is required.';
    if (!Number.isInteger(input.publicationYear) || input.publicationYear < 1450 || input.publicationYear > currentYear + 1) {
      return `Publication year must be between 1450 and ${currentYear + 1}.`;
    }
    if (!Number.isInteger(input.totalCopies) || input.totalCopies < 1) {
      return 'Total copies must be a whole number of at least 1.';
    }
    if (!Number.isInteger(input.availableCopies) || input.availableCopies < 0) {
      return 'Available copies cannot be negative.';
    }
    if (input.availableCopies > input.totalCopies) {
      return 'Available copies cannot exceed total copies.';
    }
    return null;
  }

  addBook(input: BookFormInput): ServiceResult<BookRecord> {
    const validationError = this.validate(input);
    if (validationError) return { ok: false, error: validationError };

    try {
      const created = this.db.insertBook({
        title: input.title.trim(),
        author: input.author.trim(),
        isbn: input.isbn.trim(),
        category: input.category.trim(),
        publisher: input.publisher.trim() || 'Independent Press',
        publicationYear: input.publicationYear,
        totalCopies: input.totalCopies,
        availableCopies: input.availableCopies,
      });
      return { ok: true, data: created };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to save book.',
      };
    }
  }

  updateBook(input: BookFormInput & { id: number }): ServiceResult<BookRecord> {
    const validationError = this.validate(input);
    if (validationError) return { ok: false, error: validationError };

    try {
      const updated = this.db.updateBook({
        id: input.id,
        title: input.title.trim(),
        author: input.author.trim(),
        isbn: input.isbn.trim(),
        category: input.category.trim(),
        publisher: input.publisher.trim() || 'Independent Press',
        publicationYear: input.publicationYear,
        totalCopies: input.totalCopies,
        availableCopies: input.availableCopies,
      });
      return { ok: true, data: updated };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to update book.',
      };
    }
  }

  deleteBook(id: number): ServiceResult {
    try {
      this.db.deleteBook(id);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to delete book.',
      };
    }
  }
}

export const bookService = new BookService();
