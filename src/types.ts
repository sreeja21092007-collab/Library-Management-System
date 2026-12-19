export interface BookRecord {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  publisher: string;
  publicationYear: number;
  totalCopies: number;
  availableCopies: number;
}

export interface MemberRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  registrationDate: string; // YYYY-MM-DD
}

export type BorrowingStatus = 'Borrowed' | 'Returned';
export type DisplayBorrowingStatus = 'Borrowed' | 'Overdue' | 'Returned';

export interface BorrowingRecord {
  id: number;
  bookId: number;
  memberId: number;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  returnDate: string | null; // YYYY-MM-DD | null
  status: BorrowingStatus;
}

export interface EnrichedBorrowing extends BorrowingRecord {
  bookTitle: string;
  bookAuthor: string;
  bookIsbn: string;
  memberName: string;
  memberDepartment: string;
  displayStatus: DisplayBorrowingStatus;
  daysOverdue: number;
}

export interface LibraryDatabaseSnapshot {
  books: BookRecord[];
  members: MemberRecord[];
  borrowings: BorrowingRecord[];
  counters: {
    bookId: number;
    memberId: number;
    borrowingId: number;
  };
}

export type MainTab = 'dashboard' | 'books' | 'members' | 'borrowings' | 'more';
export type BorrowingsSubTab = 'issue' | 'return' | 'history';
export type MoreSubView = 'menu' | 'search' | 'flutter';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: number;
  type: ToastType;
  message: string;
}

export interface ServiceResult<T = void> {
  ok: boolean;
  data?: T;
  error?: string;
}
