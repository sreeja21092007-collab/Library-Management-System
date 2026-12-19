import { DatabaseHelper, getTodayISO } from '../database/databaseHelper';
import {
  BookRecord,
  BorrowingRecord,
  DisplayBorrowingStatus,
  EnrichedBorrowing,
  MemberRecord,
  ServiceResult,
} from '../types';

function computeDaysOverdue(dueDate: string): number {
  const todayStr = getTodayISO();
  const [ty, tm, td] = todayStr.split('-').map(Number);
  const [dy, dm, dd] = dueDate.split('-').map(Number);
  const today = new Date(ty, tm - 1, td);
  const due = new Date(dy, dm - 1, dd);
  const diffMs = today.getTime() - due.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

export class BorrowingService {
  private db = DatabaseHelper.getInstance();

  enrichBorrowings(
    borrowings: BorrowingRecord[],
    books: BookRecord[],
    members: MemberRecord[]
  ): EnrichedBorrowing[] {
    const bookMap = new Map(books.map((b) => [b.id, b]));
    const memberMap = new Map(members.map((m) => [m.id, m]));
    const today = getTodayISO();

    return borrowings.map((record) => {
      const book = bookMap.get(record.bookId);
      const member = memberMap.get(record.memberId);
      const isOverdue = record.status === 'Borrowed' && record.dueDate < today;
      const displayStatus: DisplayBorrowingStatus =
        record.status === 'Returned'
          ? 'Returned'
          : isOverdue
          ? 'Overdue'
          : 'Borrowed';

      return {
        ...record,
        bookTitle: book?.title ?? `Book #${record.bookId}`,
        bookAuthor: book?.author ?? 'Unknown author',
        bookIsbn: book?.isbn ?? '—',
        memberName: member?.name ?? `Member #${record.memberId}`,
        memberDepartment: member?.department ?? '—',
        displayStatus,
        daysOverdue: isOverdue ? computeDaysOverdue(record.dueDate) : 0,
      };
    });
  }

  getAllEnriched(): EnrichedBorrowing[] {
    return this.enrichBorrowings(
      this.db.getAllBorrowings(),
      this.db.getAllBooks(),
      this.db.getAllMembers()
    );
  }

  getActiveEnriched(): EnrichedBorrowing[] {
    return this.getAllEnriched().filter((r) => r.status === 'Borrowed');
  }

  getMemberEnriched(memberId: number): EnrichedBorrowing[] {
    return this.enrichBorrowings(
      this.db.getMemberBorrowings(memberId),
      this.db.getAllBooks(),
      this.db.getAllMembers()
    );
  }

  issueBook(params: {
    bookId: number;
    memberId: number;
    issueDate: string;
    dueDate: string;
  }): ServiceResult<BorrowingRecord> {
    if (!params.memberId) return { ok: false, error: 'Please select a library member.' };
    if (!params.bookId) return { ok: false, error: 'Please select a book to issue.' };
    if (!params.issueDate) return { ok: false, error: 'Issue date is required.' };
    if (!params.dueDate) return { ok: false, error: 'Due date is required.' };

    try {
      const record = this.db.issueBook(params);
      return { ok: true, data: record };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to issue book.',
      };
    }
  }

  returnBook(borrowingId: number): ServiceResult<BorrowingRecord> {
    try {
      const updated = this.db.returnBook(borrowingId, getTodayISO());
      return { ok: true, data: updated };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to return book.',
      };
    }
  }
}

export const borrowingService = new BorrowingService();
