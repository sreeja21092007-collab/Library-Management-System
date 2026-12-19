import {
  AlertCircle,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  BookPlus,
  CheckCircle2,
  Clock,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react';
import { formatReadableDate } from '../database/databaseHelper';
import { BookRecord, EnrichedBorrowing } from '../types';
import { BookCoverArt } from './BookCoverArt';

interface DashboardScreenProps {
  books: BookRecord[];
  membersCount: number;
  borrowings: EnrichedBorrowing[];
  onAddBook: () => void;
  onViewBooks: () => void;
  onIssueBook: () => void;
  onReturnBook: () => void;
  onManageMembers: () => void;
  onOpenSearch: () => void;
  onViewHistory: () => void;
  onSelectBook: (book: BookRecord) => void;
}

export function DashboardScreen({
  books,
  membersCount,
  borrowings,
  onAddBook,
  onViewBooks,
  onIssueBook,
  onReturnBook,
  onManageMembers,
  onOpenSearch,
  onViewHistory,
  onSelectBook,
}: DashboardScreenProps) {
  const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0);
  const availableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0);
  const activeBorrowings = borrowings.filter((b) => b.status === 'Borrowed');
  const overdueCount = activeBorrowings.filter((b) => b.displayStatus === 'Overdue').length;
  const recentActivity = borrowings.slice(0, 6);
  const featuredBooks = books.slice(0, 4);

  const metrics = [
    {
      label: 'Total Books',
      value: books.length,
      detail: `${totalCopies} total copies`,
      icon: BookOpen,
      accent: 'text-[#263B55]',
    },
    {
      label: 'Available Books',
      value: availableCopies,
      detail: 'Ready to issue',
      icon: CheckCircle2,
      accent: 'text-[#36A77A]',
    },
    {
      label: 'Borrowed Books',
      value: activeBorrowings.length,
      detail: overdueCount > 0 ? `${overdueCount} overdue` : 'All on schedule',
      icon: ArrowLeftRight,
      accent: overdueCount > 0 ? 'text-[#E6A23C]' : 'text-[#52796F]',
    },
    {
      label: 'Total Members',
      value: membersCount,
      detail: 'Registered readers',
      icon: Users,
      accent: 'text-[#263B55]',
    },
  ];

  const quickActions = [
    {
      label: 'Add Book',
      description: 'Register a new title',
      icon: BookPlus,
      onClick: onAddBook,
      primary: true,
    },
    {
      label: 'View Books',
      description: 'Browse full catalog',
      icon: BookOpen,
      onClick: onViewBooks,
    },
    {
      label: 'Issue Book',
      description: 'Lend to a member',
      icon: ArrowLeftRight,
      onClick: onIssueBook,
    },
    {
      label: 'Return Book',
      description: 'Process active loans',
      icon: RotateCcw,
      onClick: onReturnBook,
    },
    {
      label: 'Manage Members',
      description: 'Directory & history',
      icon: Users,
      onClick: onManageMembers,
    },
  ];

  return (
    <div className="space-y-8 animate-soft-enter">
      {/* Editorial Welcome Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-[#263B55] shadow-sm">
        <img
          src="/src/assets/images/hero_library_reading_1797690288260.jpg"
          alt="Sunlit academic reading room desk with stacked hardcover books"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55 lg:opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3046]/95 via-[#263B55]/85 to-[#263B55]/35" />
        <div className="relative flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#D4A373]">
              Academic Library Operations
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Library Management System
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#F6F5F1]/85 sm:text-base">
              Welcome back. Track your catalog inventory, register members, issue and return borrowed volumes, and monitor due dates from one calm workspace.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onIssueBook}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D4A373] px-5 py-2.5 text-sm font-semibold text-[#1D2B3C] transition-colors hover:bg-[#DFB589] whitespace-nowrap cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
                Issue Book
              </button>
              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/12 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 whitespace-nowrap cursor-pointer"
              >
                <Search className="h-4 w-4" />
                Search Catalog
              </button>
            </div>
          </div>
          <div className="hidden lg:block text-right text-xs text-[#F6F5F1]/80 tabular-nums">
            <p className="font-mono">{availableCopies} of {totalCopies} copies on shelf</p>
            <p className="mt-1">{activeBorrowings.length} active loans</p>
          </div>
        </div>
      </section>

      {/* Live KPI Summary Row */}
      <section aria-label="Library overview statistics" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(38,59,85,0.06)] transition-shadow hover:shadow-[0_4px_14px_rgba(38,59,85,0.08)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#263238]/65">
                  {metric.label}
                </span>
                <Icon className={`h-4 w-4 shrink-0 ${metric.accent}`} />
              </div>
              <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#263238] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#263238]/55 tabular-nums">
                {metric.detail}
              </p>
            </div>
          );
        })}
      </section>

      {/* Quick Actions */}
      <section aria-label="Quick actions">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[#263238]">
            Quick Actions
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className={`group flex min-h-[84px] flex-col items-start justify-between rounded-2xl p-4 text-left transition-all cursor-pointer ${
                  action.primary
                    ? 'bg-[#263B55] text-white shadow-sm hover:bg-[#1D2E42]'
                    : 'bg-white text-[#263238] shadow-[0_1px_3px_rgba(38,59,85,0.06)] hover:bg-[#ECEAE3]/60'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    action.primary ? 'text-[#D4A373]' : 'text-[#52796F]'
                  }`}
                />
                <div className="mt-3">
                  <p className="text-sm font-semibold whitespace-nowrap">
                    {action.label}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      action.primary ? 'text-white/75' : 'text-[#263238]/55'
                    }`}
                  >
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Activity + Featured Shelf */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Recent Activity Ledger */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-[#263238]">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={onViewHistory}
              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#263B55] hover:text-[#52796F] whitespace-nowrap cursor-pointer"
            >
              View all history
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
            {recentActivity.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-medium text-[#263238]">
                  No borrowing transactions yet
                </p>
                <p className="mt-1 text-xs text-[#263238]/60">
                  Issue a book to see recent lending activity here.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#263238]/8">
                {recentActivity.map((item) => {
                  const statusConfig = {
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
                      label: `${item.daysOverdue}d overdue`,
                      className: 'text-[#C87D16]',
                      icon: AlertCircle,
                    },
                  }[item.displayStatus];
                  const StatusIcon = statusConfig.icon;

                  return (
                    <li
                      key={item.id}
                      className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#263238]">
                          {item.bookTitle}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#263238]/60">
                          {item.memberName}
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span className="tabular-nums">
                            {item.returnDate
                              ? `Returned ${formatReadableDate(item.returnDate)}`
                              : `Due ${formatReadableDate(item.dueDate)}`}
                          </span>
                        </p>
                      </div>
                      <div
                        className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tabular-nums ${statusConfig.className}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        <span>{statusConfig.label}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Recently Cataloged Shelf */}
        <section className="lg:col-span-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-[#263238]">
              Catalog Highlights
            </h2>
            <button
              type="button"
              onClick={onViewBooks}
              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#263B55] hover:text-[#52796F] whitespace-nowrap cursor-pointer"
            >
              All {books.length} titles
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3.5">
            {featuredBooks.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => onSelectBook(book)}
                className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B55] rounded-xl"
              >
                <BookCoverArt
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  className="aspect-[3/4] w-full"
                />
                <p className="mt-2 truncate text-xs font-medium text-[#263238]/75 tabular-nums">
                  {book.availableCopies > 0
                    ? `${book.availableCopies} available`
                    : 'All copies borrowed'}
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
