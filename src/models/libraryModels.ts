import { BookRecord, BorrowingRecord, BorrowingStatus, MemberRecord } from '../types';

export class BookModel {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publisher: string;
  publicationYear: number;
  totalCopies: number;
  availableCopies: number;

  constructor(data: BookRecord) {
    this.id = data.id;
    this.title = data.title;
    this.author = data.author;
    this.isbn = data.isbn;
    this.category = data.category;
    this.publisher = data.publisher;
    this.publicationYear = data.publicationYear;
    this.totalCopies = data.totalCopies;
    this.availableCopies = data.availableCopies;
  }

  toMap(): Record<string, string | number> {
    return {
      id: this.id,
      title: this.title,
      author: this.author,
      isbn: this.isbn,
      category: this.category,
      publisher: this.publisher,
      publication_year: this.publicationYear,
      total_copies: this.totalCopies,
      available_copies: this.availableCopies,
    };
  }

  static fromMap(map: Record<string, unknown>): BookModel {
    return new BookModel({
      id: Number(map.id ?? 0),
      title: String(map.title ?? ''),
      author: String(map.author ?? ''),
      isbn: String(map.isbn ?? ''),
      category: String(map.category ?? 'General'),
      publisher: String(map.publisher ?? ''),
      publicationYear: Number(map.publication_year ?? map.publicationYear ?? new Date().getFullYear()),
      totalCopies: Number(map.total_copies ?? map.totalCopies ?? 0),
      availableCopies: Number(map.available_copies ?? map.availableCopies ?? 0),
    });
  }

  updateBook(updates: Partial<Omit<BookRecord, 'id'>>): BookModel {
    return new BookModel({
      id: this.id,
      title: updates.title ?? this.title,
      author: updates.author ?? this.author,
      isbn: updates.isbn ?? this.isbn,
      category: updates.category ?? this.category,
      publisher: updates.publisher ?? this.publisher,
      publicationYear: updates.publicationYear ?? this.publicationYear,
      totalCopies: updates.totalCopies ?? this.totalCopies,
      availableCopies: updates.availableCopies ?? this.availableCopies,
    });
  }

  toRecord(): BookRecord {
    return {
      id: this.id,
      title: this.title,
      author: this.author,
      isbn: this.isbn,
      category: this.category,
      publisher: this.publisher,
      publicationYear: this.publicationYear,
      totalCopies: this.totalCopies,
      availableCopies: this.availableCopies,
    };
  }
}

export class MemberModel {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  registrationDate: string;

  constructor(data: MemberRecord) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.department = data.department;
    this.registrationDate = data.registrationDate;
  }

  toMap(): Record<string, string | number> {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      department: this.department,
      registration_date: this.registrationDate,
    };
  }

  static fromMap(map: Record<string, unknown>): MemberModel {
    return new MemberModel({
      id: Number(map.id ?? 0),
      name: String(map.name ?? ''),
      email: String(map.email ?? ''),
      phone: String(map.phone ?? ''),
      department: String(map.department ?? 'General Studies'),
      registrationDate: String(map.registration_date ?? map.registrationDate ?? ''),
    });
  }

  toRecord(): MemberRecord {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      department: this.department,
      registrationDate: this.registrationDate,
    };
  }
}

export class BorrowingModel {
  id: number;
  bookId: number;
  memberId: number;
  issueDate: string;
  dueDate: string;
  returnDate: string | null;
  status: BorrowingStatus;

  constructor(data: BorrowingRecord) {
    this.id = data.id;
    this.bookId = data.bookId;
    this.memberId = data.memberId;
    this.issueDate = data.issueDate;
    this.dueDate = data.dueDate;
    this.returnDate = data.returnDate;
    this.status = data.status;
  }

  toMap(): Record<string, string | number | null> {
    return {
      id: this.id,
      book_id: this.bookId,
      member_id: this.memberId,
      issue_date: this.issueDate,
      due_date: this.dueDate,
      return_date: this.returnDate,
      status: this.status,
    };
  }

  static fromMap(map: Record<string, unknown>): BorrowingModel {
    return new BorrowingModel({
      id: Number(map.id ?? 0),
      bookId: Number(map.book_id ?? map.bookId ?? 0),
      memberId: Number(map.member_id ?? map.memberId ?? 0),
      issueDate: String(map.issue_date ?? map.issueDate ?? ''),
      dueDate: String(map.due_date ?? map.dueDate ?? ''),
      returnDate: map.return_date ? String(map.return_date) : map.returnDate ? String(map.returnDate) : null,
      status: map.status === 'Returned' ? 'Returned' : 'Borrowed',
    });
  }

  toRecord(): BorrowingRecord {
    return {
      id: this.id,
      bookId: this.bookId,
      memberId: this.memberId,
      issueDate: this.issueDate,
      dueDate: this.dueDate,
      returnDate: this.returnDate,
      status: this.status,
    };
  }
}
