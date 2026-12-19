import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  CheckCircle2,
  Clock,
  History,
  RotateCcw,
  Search,
} from 'lucide-react';
import { formatReadableDate, getTodayISO } from '../database/databaseHelper';
import {
  BookRecord,
  BorrowingsSubTab,
  DisplayBorrowingStatus,
  EnrichedBorrowing,
  MemberRecord,
} from '../types';

interface BorrowingsScreenProps {
  activeSubTab: BorrowingsSubTab;
  onChangeSubTab: (tab: BorrowingsSubTab) => void;
  books: BookRecord[];
  members: MemberRecord[];
  borrowings: EnrichedBorrowing[];
  preselectedBookId: number | null;
  onClearPreselectedBook: () => void;
  onIssueBook: (params: {
    bookId: number;
    memberId: number;
    issueDate: string;
    dueDate: string;
  }) => string | null;
  onReturnBook: (borrowingId: number) => void;
}

function addDaysISO(dateISO: string, days: number): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(date.getDate()).padStart(2, '0')}`;
}

export function BorrowingsScreen({
  activeSubTab,
  onChangeSubTab,
  books,
  members,
  borrowings,
  preselectedBookId,
  onClearPreselectedBook,
  onIssueBook,
  onReturnBook,
}: BorrowingsScreenProps) {
  const [memberId, setMemberId] = useState<string>(members[0] ? String(members[0].id) : '');
  const [bookId, setBookId] = useState<string>('');
  const [issueDate, setIssueDate] = useState(getTodayISO());
  const [dueDate, setDueDate] = useState(addDaysISO(getTodayISO(), 14));
  const [issueError, setIssueError] = useState<string | null>(null);

  const [historyFilter, setHistoryFilter] = useState<'All' | DisplayBorrowingStatus>('All');
  const [historyQuery, setHistoryQuery] = useState('');

  useEffect(() => {
    if (preselectedBookId) {
      setBookId(String(preselectedBookId));
      onClearPreselectedBook();
    } else if (!bookId && books.length > 0) {
      const firstAvail = books.find((b) => b.availableCopies > 0) ?? books[0];
      setBookId(String(firstAvail.id));
    }
  }, [preselectedBookId, books, bookId, onClearPreselectedBook]);

  useEffect(() => {
    if (!memberId && members.length > 0) {
      setMemberId(String(members[0].id));
    }
  }, [members, memberId]);

  const activeLoans = useMemo(
    () => borrowings.filter((b) => b.status === 'Borrowed'),
    [borrowings]
  );

  const selectedBook = useMemo(
    () => books.find((b) => b.id === Number(bookId)) ?? null,
    [books, bookId]
  );

  const filteredHistory = useMemo(() => {
    const q = historyQuery.trim().toLowerCase();
    return borrowings.filter((b) => {
      if (historyFilter !== 'All' && b.displayStatus !== historyFilter) return false;
      if (!q) return true;
      return (
        b.bookTitle.toLowerCase().includes(q) ||
        b.memberName.toLowerCase().includes(q) ||
        String(b.id) === q
      );
    });
  }, [borrowings, historyFilter, historyQuery]);

  const handleIssueSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIssueError(null);
    const err = onIssueBook({
      bookId: Number(bookId),
      memberId: Number(memberId),
      issueDate,
      dueDate,
    });
    if (err) {
      setIssueError(err);
    }
  };

  return (
    <div className="space-y-6 animate-soft-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#263238] sm:text-3xl">
            Borrowings & Returns
          </h1>
          <p className="mt-1 text-sm text-[#263238]/65 tabular-nums">
            {activeLoans.length} active {activeLoans.length === 1 ? 'loan' : 'loans'} ·{' '}
            {borrowings.length} total records
          </p>
        </div>

        {/* Interactive Segmented Control */}
        <div className="flex items-center gap-1 rounded-xl bg-[#EAE7DF] p-1 self-start sm:self-auto">
          {([
            { id: 'issue', label: 'Issue Book', icon: ArrowLeftRight },
            { id: 'return', label: `Return (${activeLoans.length})`, icon: RotateCcw },
            { id: 'history', label: 'History', icon: History },
          ] as const).map((tab) => {
            const Icon = tab.icon;
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeSubTab(tab.id)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#263B55] shadow-sm'
                    : 'text-[#263238]/65 hover:text-[#263238]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ISSUE BOOK TAB */}
      {activeSubTab === 'issue' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleIssueSubmit}
            className="rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgba(38,59,85,0.06)] lg:col-span-7 space-y-5"
          >
            <div>
              <h2 className="font-display text-lg font-semibold text-[#263238]">
                Issue a Book to Member
              </h2>
              <p className="mt-1 text-xs text-[#263238]/60">
                Available copies decrease atomically once the loan is recorded.
              </p>
            </div>

            {issueError && (
              <div
                role="alert"
                className="rounded-xl bg-[#D9534F]/10 px-4 py-3 text-sm font-medium text-[#A9312D]"
              >
                {issueError}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Select Member *
              </label>
              <select
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="min-h-[46px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/35 cursor-pointer"
              >
                {members.length === 0 ? (
                  <option value="">No registered members</option>
                ) : (
                  members.map((m) => (
                    <option key={m.id} value={m.id}>
                      #{m.id} — {m.name} ({m.department})
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Select Book *
              </label>
              <select
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
                className="min-h-[46px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/35 cursor-pointer"
              >
                {books.length === 0 ? (
                  <option value="">No books in catalog</option>
                ) : (
                  books.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} — {b.availableCopies}/{b.totalCopies} available
                      {b.availableCopies === 0 ? ' (Out of stock)' : ''}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                  Issue Date *
                </label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => {
                    const nextIssue = e.target.value;
                    setIssueDate(nextIssue);
                    if (nextIssue && dueDate < nextIssue) {
                      setDueDate(addDaysISO(nextIssue, 14));
                    }
                  }}
                  className="min-h-[46px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                  Due Date *
                </label>
                <input
                  type="date"
                  value={dueDate}
                  min={issueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="min-h-[46px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={
                  !selectedBook ||
                  selectedBook.availableCopies <= 0 ||
                  members.length === 0
                }
                className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-colors ${
                  selectedBook &&
                  selectedBook.availableCopies > 0 &&
                  members.length > 0
                    ? 'bg-[#263B55] hover:bg-[#1D2E42] cursor-pointer'
                    : 'bg-[#263238]/25 cursor-not-allowed'
                }`}
              >
                <ArrowLeftRight className="h-4 w-4" />
                {selectedBook && selectedBook.availableCopies <= 0
                  ? 'No Copies Available to Issue'
                  : 'Confirm Issue Book'}
              </button>
            </div>
          </form>

          {/* Selected Book Availability Summary */}
          <aside className="rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgba(38,59,85,0.06)] lg:col-span-5">
            <h3 className="font-display text-base font-semibold text-[#263238]">
              Selected Book Status
            </h3>
            {selectedBook ? (
              <div className="mt-4 space-y-4">
                <div>
                  <p className="font-display text-lg font-semibold leading-snug text-[#263238]">
                    {selectedBook.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#263238]/65">
                    {selectedBook.author}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#263238]/50 tabular-nums">
                    ISBN {selectedBook.isbn}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-[#263238]/10 pt-4">
                  <div>
                    <p className="text-xs text-[#263238]/55">Available Copies</p>
                    <p
                      className={`mt-1 font-display text-2xl font-semibold tabular-nums ${
                        selectedBook.availableCopies > 0
                          ? 'text-[#36A77A]'
                          : 'text-[#D9534F]'
                      }`}
                    >
                      {selectedBook.availableCopies}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#263238]/55">Total Copies</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#263238] tabular-nums">
                      {selectedBook.totalCopies}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F6F5F1] p-4 text-xs leading-relaxed text-[#263238]/75">
                  {selectedBook.availableCopies > 0 ? (
                    <p>
                      After issuing, <strong className="tabular-nums">{selectedBook.availableCopies - 1}</strong>{' '}
                      {selectedBook.availableCopies - 1 === 1 ? 'copy' : 'copies'} will remain available on the shelf. Due back on{' '}
                      <strong className="tabular-nums">{formatReadableDate(dueDate)}</strong>.
                    </p>
                  ) : (
                    <p className="text-[#A9312D]">
                      All {selectedBook.totalCopies} copies of this book are currently checked out. Process a return first before issuing another copy.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-[#263238]/55">
                Choose a book to review its availability.
              </p>
            )}
          </aside>
        </div>
      )}

      {/* RETURN BOOK TAB */}
      {activeSubTab === 'return' && (
        <div className="rounded-2xl bg-white shadow-[0_1px_3px_rgba(38,59,85,0.06)] overflow-hidden">
          {activeLoans.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#36A77A]/60" />
              <h3 className="mt-4 font-display text-lg font-semibold text-[#263238]">
                All books have been returned
              </h3>
              <p className="mt-1 text-sm text-[#263238]/60">
                There are no active borrowings awaiting return right now.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-[#263238]/10 bg-[#F6F5F1]/65 text-xs font-semibold text-[#263238]/65">
                  <tr>
                    <th className="px-5 py-3.5">Loan ID</th>
                    <th className="px-5 py-3.5">Book Title</th>
                    <th className="px-5 py-3.5">Member</th>
                    <th className="px-5 py-3.5">Issued</th>
                    <th className="px-5 py-3.5">Due Date</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#263238]/8">
                  {activeLoans.map((loan) => {
                    const isOverdue = loan.displayStatus === 'Overdue';
                    return (
                      <tr key={loan.id} className="hover:bg-[#F6F5F1]/45 transition-colors">
                        <td className="px-5 py-4 font-mono text-xs text-[#263238]/60 tabular-nums">
                          #{loan.id}
                        </td>
                        <td className="px-5 py-4 font-medium text-[#263238]">
                          {loan.bookTitle}
                        </td>
                        <td className="px-5 py-4 text-[#263238]/80">
                          {loan.memberName}
                        </td>
                        <td className="px-5 py-4 text-xs text-[#263238]/65 tabular-nums">
                          {formatReadableDate(loan.issueDate)}
                        </td>
                        <td className="px-5 py-4 text-xs text-[#263238]/80 tabular-nums">
                          {formatReadableDate(loan.dueDate)}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
                              isOverdue ? 'text-[#C87D16]' : 'text-[#263B55]'
                            }`}
                          >
                            {isOverdue ? (
                              <AlertCircle className="h-3.5 w-3.5" />
                            ) : (
                              <Clock className="h-3.5 w-3.5" />
                            )}
                            {isOverdue ? `${loan.daysOverdue}d overdue` : 'Borrowed'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => onReturnBook(loan.id)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#52796F] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#416159] whitespace-nowrap cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Return Book
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* HISTORY TAB */}
      {activeSubTab === 'history' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(38,59,85,0.06)] sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263238]/40" />
              <input
                type="text"
                value={historyQuery}
                onChange={(e) => setHistoryQuery(e.target.value)}
                placeholder="Filter by book title, member name, or loan ID..."
                className="min-h-[42px] w-full rounded-xl bg-[#F6F5F1] pl-10 pr-4 text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:ring-2 focus:ring-[#263B55]/30"
              />
            </div>

            <div className="flex items-center gap-1 rounded-xl bg-[#F6F5F1] p-1 overflow-x-auto">
              {(['All', 'Borrowed', 'Overdue', 'Returned'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setHistoryFilter(status)}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    historyFilter === status
                      ? 'bg-white text-[#263B55] shadow-sm'
                      : 'text-[#263238]/60 hover:text-[#263238]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
            {filteredHistory.length === 0 ? (
              <div className="px-6 py-14 text-center text-sm text-[#263238]/60">
                No borrowing records match this filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="border-b border-[#263238]/10 bg-[#F6F5F1]/65 text-xs font-semibold text-[#263238]/65">
                    <tr>
                      <th className="px-5 py-3.5">ID</th>
                      <th className="px-5 py-3.5">Book Title</th>
                      <th className="px-5 py-3.5">Member</th>
                      <th className="px-5 py-3.5">Issue Date</th>
                      <th className="px-5 py-3.5">Due Date</th>
                      <th className="px-5 py-3.5">Return Date</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#263238]/8">
                    {filteredHistory.map((loan) => {
                      const statusStyle = {
                        Returned: {
                          label: 'Returned',
                          color: 'text-[#36A77A]',
                          icon: CheckCircle2,
                        },
                        Borrowed: {
                          label: 'Borrowed',
                          color: 'text-[#263B55]',
                          icon: Clock,
                        },
                        Overdue: {
                          label: `Overdue (${loan.daysOverdue}d)`,
                          color: 'text-[#C87D16]',
                          icon: AlertCircle,
                        },
                      }[loan.displayStatus];
                      const StatusIcon = statusStyle.icon;

                      return (
                        <tr key={loan.id} className="hover:bg-[#F6F5F1]/40 transition-colors">
                          <td className="px-5 py-3.5 font-mono text-xs text-[#263238]/55 tabular-nums">
                            #{loan.id}
                          </td>
                          <td className="px-5 py-3.5 font-medium text-[#263238]">
                            {loan.bookTitle}
                          </td>
                          <td className="px-5 py-3.5 text-[#263238]/80">
                            {loan.memberName}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-[#263238]/65 tabular-nums">
                            {formatReadableDate(loan.issueDate)}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-[#263238]/65 tabular-nums">
                            {formatReadableDate(loan.dueDate)}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-[#263238]/65 tabular-nums">
                            {formatReadableDate(loan.returnDate)}
                          </td>
                          <td className="px-5 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums ${statusStyle.color}`}
                            >
                              <StatusIcon className="h-3.5 w-3.5" />
                              {statusStyle.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
