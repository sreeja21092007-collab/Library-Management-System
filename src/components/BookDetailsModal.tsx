import {
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  Pencil,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { formatReadableDate } from '../database/databaseHelper';
import { BookRecord, EnrichedBorrowing } from '../types';
import { BookCoverArt } from './BookCoverArt';

interface BookDetailsModalProps {
  book: BookRecord | null;
  borrowings: EnrichedBorrowing[];
  onClose: () => void;
  onEdit: (book: BookRecord) => void;
  onDelete: (book: BookRecord) => void;
  onIssue: (bookId: number) => void;
}

export function BookDetailsModal({
  book,
  borrowings,
  onClose,
  onEdit,
  onDelete,
  onIssue,
}: BookDetailsModalProps) {
  if (!book) return null;

  const isAvailable = book.availableCopies > 0;
  const bookLoans = borrowings.filter((b) => b.bookId === book.id);
  const activeLoans = bookLoans.filter((b) => b.status === 'Borrowed');

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#182535]/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-details-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl animate-soft-enter"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-xs text-[#263238]/55 tabular-nums">
            Catalog Record #{book.id}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close book details"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#263238]/50 hover:bg-[#F6F5F1] hover:text-[#263238] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-6 sm:flex-row">
          <div className="mx-auto w-36 shrink-0 sm:mx-0 sm:w-44">
            <BookCoverArt
              title={book.title}
              author={book.author}
              category={book.category}
              className="aspect-[3/4] w-full"
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[#52796F]">
              {book.category}
            </p>
            <h2
              id="book-details-title"
              className="mt-1 font-display text-2xl font-semibold leading-tight text-[#263238]"
            >
              {book.title}
            </h2>
            <p className="mt-1 text-sm text-[#263238]/75">by {book.author}</p>

            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
              {isAvailable ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#36A77A]" />
                  <span className="text-[#36A77A]">
                    Available ({book.availableCopies} of {book.totalCopies} copies)
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-[#D9534F]" />
                  <span className="text-[#D9534F]">
                    Borrowed Out (0 of {book.totalCopies} copies)
                  </span>
                </>
              )}
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#263238]/10 pt-4 text-sm">
              <div>
                <dt className="text-xs text-[#263238]/50">ISBN</dt>
                <dd className="mt-0.5 font-mono text-xs text-[#263238] tabular-nums">
                  {book.isbn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#263238]/50">Publisher</dt>
                <dd className="mt-0.5 text-[#263238]">{book.publisher}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#263238]/50">Publication Year</dt>
                <dd className="mt-0.5 text-[#263238] tabular-nums">
                  {book.publicationYear}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#263238]/50">Currently Borrowed</dt>
                <dd className="mt-0.5 text-[#263238] tabular-nums">
                  {activeLoans.length} {activeLoans.length === 1 ? 'copy' : 'copies'}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Active Borrowers */}
        <div className="mt-6 border-t border-[#263238]/10 pt-5">
          <h3 className="font-display text-base font-semibold text-[#263238]">
            Current Borrowers
          </h3>
          {activeLoans.length === 0 ? (
            <p className="mt-2 text-sm text-[#263238]/55">
              No active loans. All copies are currently on the shelf.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[#263238]/8 rounded-xl bg-[#F6F5F1] px-4">
              {activeLoans.map((loan) => (
                <li
                  key={loan.id}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#263238]">
                      {loan.memberName}
                    </p>
                    <p className="text-xs text-[#263238]/60 tabular-nums">
                      Issued {formatReadableDate(loan.issueDate)} · Due{' '}
                      {formatReadableDate(loan.dueDate)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold tabular-nums ${
                      loan.displayStatus === 'Overdue'
                        ? 'text-[#C87D16]'
                        : 'text-[#263B55]'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {loan.displayStatus === 'Overdue'
                      ? `${loan.daysOverdue}d overdue`
                      : 'Borrowed'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#263238]/10 pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(book)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F6F5F1] px-4 py-2 text-sm font-medium text-[#263238] hover:bg-[#E7E4DC] cursor-pointer"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(book)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D9534F]/10 px-4 py-2 text-sm font-medium text-[#B8322E] hover:bg-[#D9534F]/18 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>

          <button
            type="button"
            disabled={!isAvailable}
            onClick={() => onIssue(book.id)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold text-white transition-colors whitespace-nowrap ${
              isAvailable
                ? 'bg-[#263B55] hover:bg-[#1D2E42] cursor-pointer'
                : 'bg-[#263238]/25 cursor-not-allowed'
            }`}
          >
            <ArrowLeftRight className="h-4 w-4" />
            {isAvailable ? 'Issue This Book' : 'No Copies Available'}
          </button>
        </div>
      </div>
    </div>
  );
}
