import {
  BookRecord,
  BorrowingRecord,
  LibraryDatabaseSnapshot,
  MemberRecord,
} from '../types';

const STORAGE_KEY = 'lms_sqlite_local_v1';

function offsetDate(daysFromToday: number): string {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayISO(): string {
  return offsetDate(0);
}

export function formatReadableDate(iso: string | null): string {
  if (!iso) return '—';
  const [year, month, day] = iso.split('-').map(Number);
  if (!year || !month || !day) return iso;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function createSeedDatabase(): LibraryDatabaseSnapshot {
  const books: BookRecord[] = [
    {
      id: 1,
      title: 'Introduction to Algorithms',
      author: 'Thomas H. Cormen',
      isbn: '978-0-262-04630-5',
      category: 'Computer Science',
      publisher: 'MIT Press',
      publicationYear: 2022,
      totalCopies: 6,
      availableCopies: 4,
    },
    {
      id: 2,
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      isbn: '978-0-13-449416-6',
      category: 'Software Engineering',
      publisher: 'Pearson',
      publicationYear: 2017,
      totalCopies: 4,
      availableCopies: 3,
    },
    {
      id: 3,
      title: 'The Elements of Style',
      author: 'William Strunk Jr.',
      isbn: '978-0-205-30902-3',
      category: 'Literature',
      publisher: 'Longman',
      publicationYear: 1999,
      totalCopies: 5,
      availableCopies: 5,
    },
    {
      id: 4,
      title: 'A Pattern Language',
      author: 'Christopher Alexander',
      isbn: '978-0-19-501919-3',
      category: 'Architecture',
      publisher: 'Oxford University Press',
      publicationYear: 1977,
      totalCopies: 3,
      availableCopies: 2,
    },
    {
      id: 5,
      title: 'Sapiens: A Brief History of Humankind',
      author: 'Yuval Noah Harari',
      isbn: '978-0-06-231609-7',
      category: 'History',
      publisher: 'Harper',
      publicationYear: 2015,
      totalCopies: 4,
      availableCopies: 3,
    },
    {
      id: 6,
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      isbn: '978-1-449-37332-0',
      category: 'Computer Science',
      publisher: "O'Reilly Media",
      publicationYear: 2017,
      totalCopies: 2,
      availableCopies: 0,
    },
    {
      id: 7,
      title: 'The Pragmatic Programmer',
      author: 'David Thomas & Andrew Hunt',
      isbn: '978-0-13-595705-9',
      category: 'Software Engineering',
      publisher: 'Addison-Wesley',
      publicationYear: 2019,
      totalCopies: 5,
      availableCopies: 4,
    },
    {
      id: 8,
      title: 'Cosmos',
      author: 'Carl Sagan',
      isbn: '978-0-345-53943-4',
      category: 'Science',
      publisher: 'Ballantine Books',
      publicationYear: 2013,
      totalCopies: 3,
      availableCopies: 2,
    },
    {
      id: 9,
      title: 'Meditations',
      author: 'Marcus Aurelius',
      isbn: '978-0-812-96825-5',
      category: 'Philosophy',
      publisher: 'Modern Library',
      publicationYear: 2002,
      totalCopies: 4,
      availableCopies: 4,
    },
    {
      id: 10,
      title: 'Database System Concepts',
      author: 'Abraham Silberschatz',
      isbn: '978-0-07-802215-9',
      category: 'Computer Science',
      publisher: 'McGraw-Hill',
      publicationYear: 2019,
      totalCopies: 4,
      availableCopies: 3,
    },
  ];

  const members: MemberRecord[] = [
    {
      id: 1,
      name: 'Ananya Rao',
      email: 'ananya.rao@university.edu',
      phone: '+91 98450 21432',
      department: 'Computer Science',
      registrationDate: offsetDate(-120),
    },
    {
      id: 2,
      name: 'Daniel Brooks',
      email: 'd.brooks@university.edu',
      phone: '+1 415 555 0194',
      department: 'Architecture',
      registrationDate: offsetDate(-95),
    },
    {
      id: 3,
      name: 'Meera Nair',
      email: 'meera.nair@university.edu',
      phone: '+91 98201 77645',
      department: 'English Literature',
      registrationDate: offsetDate(-80),
    },
    {
      id: 4,
      name: 'Samuel Okafor',
      email: 's.okafor@university.edu',
      phone: '+44 20 7946 0821',
      department: 'Data Engineering',
      registrationDate: offsetDate(-62),
    },
    {
      id: 5,
      name: 'Priya Menon',
      email: 'priya.menon@university.edu',
      phone: '+91 97410 33890',
      department: 'Physics & Astronomy',
      registrationDate: offsetDate(-40),
    },
    {
      id: 6,
      name: 'Hannah Lindholm',
      email: 'h.lindholm@university.edu',
      phone: '+46 8 501 249 11',
      department: 'History',
      registrationDate: offsetDate(-18),
    },
  ];

  const borrowings: BorrowingRecord[] = [
    {
      id: 1,
      bookId: 1,
      memberId: 1,
      issueDate: offsetDate(-25),
      dueDate: offsetDate(-11),
      returnDate: offsetDate(-13),
      status: 'Returned',
    },
    {
      id: 2,
      bookId: 6,
      memberId: 4,
      issueDate: offsetDate(-21),
      dueDate: offsetDate(-7),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 3,
      bookId: 6,
      memberId: 1,
      issueDate: offsetDate(-10),
      dueDate: offsetDate(4),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 4,
      bookId: 4,
      memberId: 2,
      issueDate: offsetDate(-8),
      dueDate: offsetDate(6),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 5,
      bookId: 1,
      memberId: 4,
      issueDate: offsetDate(-5),
      dueDate: offsetDate(9),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 6,
      bookId: 2,
      memberId: 1,
      issueDate: offsetDate(-3),
      dueDate: offsetDate(11),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 7,
      bookId: 5,
      memberId: 6,
      issueDate: offsetDate(-19),
      dueDate: offsetDate(-5),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 8,
      bookId: 7,
      memberId: 3,
      issueDate: offsetDate(-2),
      dueDate: offsetDate(12),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 9,
      bookId: 8,
      memberId: 5,
      issueDate: offsetDate(-1),
      dueDate: offsetDate(13),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 10,
      bookId: 10,
      memberId: 4,
      issueDate: offsetDate(-4),
      dueDate: offsetDate(10),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 11,
      bookId: 1,
      memberId: 5,
      issueDate: offsetDate(-6),
      dueDate: offsetDate(8),
      returnDate: null,
      status: 'Borrowed',
    },
    {
      id: 12,
      bookId: 3,
      memberId: 3,
      issueDate: offsetDate(-30),
      dueDate: offsetDate(-16),
      returnDate: offsetDate(-17),
      status: 'Returned',
    },
  ];

  // Ensure availableCopies strictly equals totalCopies - active borrowed count for consistency
  const activeCountByBook = new Map<number, number>();
  for (const b of borrowings) {
    if (b.status === 'Borrowed') {
      activeCountByBook.set(b.bookId, (activeCountByBook.get(b.bookId) ?? 0) + 1);
    }
  }
  const normalizedBooks = books.map((book) => ({
    ...book,
    availableCopies: Math.max(0, Math.min(book.totalCopies, book.totalCopies - (activeCountByBook.get(book.id) ?? 0))),
  }));

  return {
    books: normalizedBooks,
    members,
    borrowings,
    counters: {
      bookId: normalizedBooks.length + 1,
      memberId: members.length + 1,
      borrowingId: borrowings.length + 1,
    },
  };
}

/**
 * Local relational database helper replicating the SQLite schema constraints:
 * - Auto-incrementing primary keys for books, members, borrowings
 * - Unique ISBN enforcement (normalized without whitespace)
 * - Foreign key enforcement between borrowings -> books / members
 * - Atomic transactions with rollback on issueBook() and returnBook()
 * - Strict copy count invariants (0 <= availableCopies <= totalCopies)
 */
export class DatabaseHelper {
  private static instance: DatabaseHelper | null = null;
  private db: LibraryDatabaseSnapshot;

  private constructor() {
    this.db = this.load();
  }

  static getInstance(): DatabaseHelper {
    if (!DatabaseHelper.instance) {
      DatabaseHelper.instance = new DatabaseHelper();
    }
    return DatabaseHelper.instance;
  }

  private load(): LibraryDatabaseSnapshot {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LibraryDatabaseSnapshot;
        if (
          parsed &&
          Array.isArray(parsed.books) &&
          Array.isArray(parsed.members) &&
          Array.isArray(parsed.borrowings) &&
          parsed.counters
        ) {
          return parsed;
        }
      }
    } catch {
      // Fallback to seed database if storage is corrupted
    }
    const seed = createSeedDatabase();
    this.persist(seed);
    return seed;
  }

  private persist(snapshot: LibraryDatabaseSnapshot): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Storage quota exceeded — keep in-memory state consistent
    }
  }

  private cloneSnapshot(): LibraryDatabaseSnapshot {
    return {
      books: this.db.books.map((b) => ({ ...b })),
      members: this.db.members.map((m) => ({ ...m })),
      borrowings: this.db.borrowings.map((r) => ({ ...r })),
      counters: { ...this.db.counters },
    };
  }

  private runTransaction<T>(fn: (draft: LibraryDatabaseSnapshot) => T): T {
    const draft = this.cloneSnapshot();
    const result = fn(draft);
    // Commit atomically only if fn didn't throw
    this.db = draft;
    this.persist(this.db);
    return result;
  }

  static normalizeIsbn(isbn: string): string {
    return isbn.replace(/[^0-9Xx]/g, '').toUpperCase();
  }

  getSnapshot(): LibraryDatabaseSnapshot {
    return this.cloneSnapshot();
  }

  resetDatabase(): LibraryDatabaseSnapshot {
    const seed = createSeedDatabase();
    this.db = seed;
    this.persist(this.db);
    return this.cloneSnapshot();
  }

  // ---- Books CRUD ----

  getAllBooks(): BookRecord[] {
    return this.db.books.map((b) => ({ ...b }));
  }

  getBookById(id: number): BookRecord | null {
    const found = this.db.books.find((b) => b.id === id);
    return found ? { ...found } : null;
  }

  searchBooks(query: string, category?: string, availability?: string): BookRecord[] {
    const q = query.trim().toLowerCase();
    const qNorm = DatabaseHelper.normalizeIsbn(query);
    return this.db.books
      .filter((b) => {
        if (category && category !== 'All' && b.category !== category) return false;
        if (availability === 'Available' && b.availableCopies <= 0) return false;
        if (availability === 'Out' && b.availableCopies > 0) return false;
        if (!q) return true;
        const isbnNorm = DatabaseHelper.normalizeIsbn(b.isbn);
        return (
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.isbn.toLowerCase().includes(q) ||
          (qNorm.length >= 3 && isbnNorm.includes(qNorm))
        );
      })
      .map((b) => ({ ...b }));
  }

  insertBook(input: Omit<BookRecord, 'id'>): BookRecord {
    return this.runTransaction((draft) => {
      const normalized = DatabaseHelper.normalizeIsbn(input.isbn);
      const duplicate = draft.books.some(
        (b) => DatabaseHelper.normalizeIsbn(b.isbn) === normalized
      );
      if (duplicate) {
        throw new Error(`A book with ISBN "${input.isbn}" already exists.`);
      }
      if (input.totalCopies < 1) {
        throw new Error('Total copies must be at least 1.');
      }
      if (input.availableCopies < 0 || input.availableCopies > input.totalCopies) {
        throw new Error('Available copies must be between 0 and total copies.');
      }

      const created: BookRecord = {
        ...input,
        id: draft.counters.bookId++,
      };
      draft.books.unshift(created);
      return { ...created };
    });
  }

  updateBook(book: BookRecord): BookRecord {
    return this.runTransaction((draft) => {
      const index = draft.books.findIndex((b) => b.id === book.id);
      if (index === -1) {
        throw new Error(`Book #${book.id} was not found.`);
      }

      const normalized = DatabaseHelper.normalizeIsbn(book.isbn);
      const duplicate = draft.books.some(
        (b) => b.id !== book.id && DatabaseHelper.normalizeIsbn(b.isbn) === normalized
      );
      if (duplicate) {
        throw new Error(`Another book already uses ISBN "${book.isbn}".`);
      }

      const activeBorrowings = draft.borrowings.filter(
        (r) => r.bookId === book.id && r.status === 'Borrowed'
      ).length;

      if (book.totalCopies < activeBorrowings) {
        throw new Error(
          `Total copies cannot be less than the ${activeBorrowings} active borrowed ${
            activeBorrowings === 1 ? 'copy' : 'copies'
          }.`
        );
      }

      if (book.availableCopies < 0 || book.availableCopies > book.totalCopies) {
        throw new Error('Available copies must be between 0 and total copies.');
      }

      const maxAllowedAvailable = book.totalCopies - activeBorrowings;
      if (book.availableCopies > maxAllowedAvailable) {
        throw new Error(
          `Available copies cannot exceed ${maxAllowedAvailable} because ${activeBorrowings} ${
            activeBorrowings === 1 ? 'copy is' : 'copies are'
          } currently borrowed.`
        );
      }

      draft.books[index] = { ...book };
      return { ...book };
    });
  }

  deleteBook(id: number): void {
    this.runTransaction((draft) => {
      const exists = draft.books.some((b) => b.id === id);
      if (!exists) {
        throw new Error(`Book #${id} was not found.`);
      }
      const activeCount = draft.borrowings.filter(
        (r) => r.bookId === id && r.status === 'Borrowed'
      ).length;
      if (activeCount > 0) {
        throw new Error(
          `Cannot delete this book while ${activeCount} ${
            activeCount === 1 ? 'copy is' : 'copies are'
          } currently borrowed.`
        );
      }
      draft.borrowings = draft.borrowings.filter((r) => r.bookId !== id);
      draft.books = draft.books.filter((b) => b.id !== id);
    });
  }

  // ---- Members CRUD ----

  getAllMembers(): MemberRecord[] {
    return this.db.members.map((m) => ({ ...m }));
  }

  getMemberById(id: number): MemberRecord | null {
    const found = this.db.members.find((m) => m.id === id);
    return found ? { ...found } : null;
  }

  insertMember(input: Omit<MemberRecord, 'id'>): MemberRecord {
    return this.runTransaction((draft) => {
      const duplicateEmail = draft.members.some(
        (m) => m.email.toLowerCase() === input.email.trim().toLowerCase()
      );
      if (duplicateEmail) {
        throw new Error(`A member with email "${input.email}" is already registered.`);
      }
      const created: MemberRecord = {
        ...input,
        id: draft.counters.memberId++,
      };
      draft.members.unshift(created);
      return { ...created };
    });
  }

  updateMember(member: MemberRecord): MemberRecord {
    return this.runTransaction((draft) => {
      const index = draft.members.findIndex((m) => m.id === member.id);
      if (index === -1) {
        throw new Error(`Member #${member.id} was not found.`);
      }
      const duplicateEmail = draft.members.some(
        (m) =>
          m.id !== member.id &&
          m.email.toLowerCase() === member.email.trim().toLowerCase()
      );
      if (duplicateEmail) {
        throw new Error(`Another member already uses "${member.email}".`);
      }
      draft.members[index] = { ...member };
      return { ...member };
    });
  }

  deleteMember(id: number): void {
    this.runTransaction((draft) => {
      const exists = draft.members.some((m) => m.id === id);
      if (!exists) {
        throw new Error(`Member #${id} was not found.`);
      }
      const activeCount = draft.borrowings.filter(
        (r) => r.memberId === id && r.status === 'Borrowed'
      ).length;
      if (activeCount > 0) {
        throw new Error(
          `Cannot delete member with ${activeCount} active borrowed ${
            activeCount === 1 ? 'book' : 'books'
          }. Return all books first.`
        );
      }
      draft.borrowings = draft.borrowings.filter((r) => r.memberId !== id);
      draft.members = draft.members.filter((m) => m.id !== id);
    });
  }

  // ---- Borrowings (Transactional) ----

  getAllBorrowings(): BorrowingRecord[] {
    return this.db.borrowings
      .map((r) => ({ ...r }))
      .sort((a, b) => {
        const dateA = a.returnDate ?? a.issueDate;
        const dateB = b.returnDate ?? b.issueDate;
        if (dateB !== dateA) return dateB.localeCompare(dateA);
        return b.id - a.id;
      });
  }

  getActiveBorrowings(): BorrowingRecord[] {
    return this.getAllBorrowings().filter((r) => r.status === 'Borrowed');
  }

  getMemberBorrowings(memberId: number): BorrowingRecord[] {
    return this.getAllBorrowings().filter((r) => r.memberId === memberId);
  }

  issueBook(params: {
    bookId: number;
    memberId: number;
    issueDate: string;
    dueDate: string;
  }): BorrowingRecord {
    return this.runTransaction((draft) => {
      const member = draft.members.find((m) => m.id === params.memberId);
      if (!member) {
        throw new Error('Selected member does not exist.');
      }

      const bookIndex = draft.books.findIndex((b) => b.id === params.bookId);
      if (bookIndex === -1) {
        throw new Error('Selected book does not exist.');
      }

      const book = draft.books[bookIndex];
      if (book.availableCopies <= 0) {
        throw new Error(`No available copies of "${book.title}" right now.`);
      }

      if (params.dueDate < params.issueDate) {
        throw new Error('Due date must be on or after the issue date.');
      }

      const updatedAvailable = book.availableCopies - 1;
      if (updatedAvailable < 0) {
        throw new Error('Available copies cannot be negative.');
      }

      draft.books[bookIndex] = {
        ...book,
        availableCopies: updatedAvailable,
      };

      const record: BorrowingRecord = {
        id: draft.counters.borrowingId++,
        bookId: book.id,
        memberId: member.id,
        issueDate: params.issueDate,
        dueDate: params.dueDate,
        returnDate: null,
        status: 'Borrowed',
      };

      draft.borrowings.unshift(record);
      return { ...record };
    });
  }

  returnBook(borrowingId: number, returnDate: string = getTodayISO()): BorrowingRecord {
    return this.runTransaction((draft) => {
      const recordIndex = draft.borrowings.findIndex((r) => r.id === borrowingId);
      if (recordIndex === -1) {
        throw new Error(`Borrowing record #${borrowingId} was not found.`);
      }

      const record = draft.borrowings[recordIndex];
      if (record.status === 'Returned') {
        throw new Error(`Borrowing #${borrowingId} has already been returned.`);
      }

      const bookIndex = draft.books.findIndex((b) => b.id === record.bookId);
      if (bookIndex === -1) {
        throw new Error('Associated book record could not be found.');
      }

      const book = draft.books[bookIndex];
      const nextAvailable = book.availableCopies + 1;
      if (nextAvailable > book.totalCopies) {
        throw new Error('Available copies cannot exceed total copies.');
      }

      draft.books[bookIndex] = {
        ...book,
        availableCopies: nextAvailable,
      };

      const updatedRecord: BorrowingRecord = {
        ...record,
        returnDate,
        status: 'Returned',
      };
      draft.borrowings[recordIndex] = updatedRecord;

      return { ...updatedRecord };
    });
  }
}
