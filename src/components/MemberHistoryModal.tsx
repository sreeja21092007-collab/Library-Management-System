import { AlertCircle, CheckCircle2, Clock, RotateCcw, X } from 'lucide-react';
import { formatReadableDate } from '../database/databaseHelper';
import { EnrichedBorrowing, MemberRecord } from '../types';

interface MemberHistoryModalProps {
  member: MemberRecord | null;
  borrowings: EnrichedBorrowing[];
  onClose: () => void;
  onReturnBook: (borrowingId: number) => void;
}

export function MemberHistoryModal({
  member,
  borrowings,
  onClose,
  onReturnBook,
}: MemberHistoryModalProps) {
  if (!member) return null;

  const memberLoans = borrowings.filter((b) => b.memberId === member.id);
  const activeCount = memberLoans.filter((b) => b.status === 'Borrowed').length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#182535]/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-history-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl animate-soft-enter"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#263238]/10 pb-4">
          <div>
            <h2
              id="member-history-title"
              className="font-display text-xl font-semibold text-[#263238]"
            >
              {member.name}
            </h2>
            <p className="mt-0.5 text-xs text-[#263238]/60 tabular-nums">
              {member.department} · ID #{member.id} · {activeCount} active{' '}
              {activeCount === 1 ? 'loan' : 'loans'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close borrowing history"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#263238]/50 hover:bg-[#F6F5F1] hover:text-[#263238] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4">
          {memberLoans.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#263238]/60">
              This member has no borrowing records yet.
            </p>
          ) : (
            <ul className="divide-y divide-[#263238]/8">
              {memberLoans.map((loan) => {
                const statusInfo = {
                  Returned: {
                    label: 'Returned',
                    className: 'text-[#36A77A]',
                    icon: CheckCircle2,
                  },
                  Borrowed: {
                    label: 'Borrowed',
                    className: 'text-[#263B55]',
                    icon: Clock,
                  },
                  Overdue: {
                    label: `${loan.daysOverdue}d overdue`,
                    className: 'text-[#C87D16]',
                    icon: AlertCircle,
                  },
                }[loan.displayStatus];
                const Icon = statusInfo.icon;

                return (
                  <li
                    key={loan.id}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#263238]">
                        {loan.bookTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#263238]/60 tabular-nums">
                        Issued {formatReadableDate(loan.issueDate)} · Due{' '}
                        {formatReadableDate(loan.dueDate)}
                        {loan.returnDate &&
                          ` · Returned ${formatReadableDate(loan.returnDate)}`}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${statusInfo.className}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {statusInfo.label}
                      </span>
                      {loan.status === 'Borrowed' && (
                        <button
                          type="button"
                          onClick={() => onReturnBook(loan.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#52796F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#416159] whitespace-nowrap cursor-pointer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Return
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
