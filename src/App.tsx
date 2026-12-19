/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  Code2,
  LayoutDashboard,
  MoreHorizontal,
  Search,
  Users,
} from 'lucide-react';
import { BookDetailsModal } from './components/BookDetailsModal';
import { BookFormModal } from './components/BookFormModal';
import { BooksScreen } from './components/BooksScreen';
import { BorrowingsScreen } from './components/BorrowingsScreen';
import { ConfirmDialog } from './components/ConfirmDialog';
import { DashboardScreen } from './components/DashboardScreen';
import { FlutterProjectScreen } from './components/FlutterProjectScreen';
import { MemberFormModal } from './components/MemberFormModal';
import { MemberHistoryModal } from './components/MemberHistoryModal';
import { MembersScreen } from './components/MembersScreen';
import { MoreScreen } from './components/MoreScreen';
import { SearchScreen } from './components/SearchScreen';
import { ToastBanner } from './components/ToastBanner';
import { DatabaseHelper } from './database/databaseHelper';
import { BookFormInput, bookService } from './services/bookService';
import { borrowingService } from './services/borrowingService';
import { MemberFormInput, memberService } from './services/memberService';
import {
  BookRecord,
  BorrowingsSubTab,
  MainTab,
  MemberRecord,
  MoreSubView,
  ToastMessage,
  ToastType,
} from './types';

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function App() {
  const db = useMemo(() => DatabaseHelper.getInstance(), []);

  const [snapshot, setSnapshot] = useState(() => db.getSnapshot());
  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [borrowingsSubTab, setBorrowingsSubTab] = useState<BorrowingsSubTab>('issue');
  const [moreSubView, setMoreSubView] = useState<MoreSubView>('menu');

  // Modals & selected records
  const [bookFormOpen, setBookFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<BookRecord | null>(null);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const [preselectedIssueBookId, setPreselectedIssueBookId] = useState<number | null>(null);

  const [memberFormOpen, setMemberFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<MemberRecord | null>(null);
  const [historyMemberId, setHistoryMemberId] = useState<number | null>(null);

  // Confirmations
  const [confirmState, setConfirmState] = useState<{
    title: string;
    description: string;
    confirmLabel: string;
    onConfirm: () => void;
  } | null>(null);

  // Toast
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimer = useRef<number | null>(null);

  const refreshData = useCallback(() => {
    setSnapshot(db.getSnapshot());
  }, [db]);

  const showToast = useCallback((type: ToastType, message: string) => {
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    setToast({ id: Date.now(), type, message });
    toastTimer.current = window.setTimeout(() => setToast(null), 3800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const enrichedBorrowings = useMemo(
    () =>
      borrowingService.enrichBorrowings(
        [...snapshot.borrowings].sort((a, b) => {
          const dA = a.returnDate ?? a.issueDate;
          const dB = b.returnDate ?? b.issueDate;
          if (dB !== dA) return dB.localeCompare(dA);
          return b.id - a.id;
        }),
        snapshot.books,
        snapshot.members
      ),
    [snapshot]
  );

  const activeLoanCount = useMemo(
    () => enrichedBorrowings.filter((b) => b.status === 'Borrowed').length,
    [enrichedBorrowings]
  );

  const selectedBook = useMemo(
    () => snapshot.books.find((b) => b.id === selectedBookId) ?? null,
    [snapshot.books, selectedBookId]
  );

  const historyMember = useMemo(
    () => snapshot.members.find((m) => m.id === historyMemberId) ?? null,
    [snapshot.members, historyMemberId]
  );

  // Navigation helpers
  const goToTab = (tab: MainTab) => {
    setActiveTab(tab);
    if (tab === 'more') {
      setMoreSubView('menu');
    }
  };

  const openSearch = () => {
    setActiveTab('more');
    setMoreSubView('search');
  };

  const openFlutterSource = () => {
    setActiveTab('more');
    setMoreSubView('flutter');
  };

  const openIssueFlow = (bookId?: number) => {
    if (bookId) {
      setPreselectedIssueBookId(bookId);
      setSelectedBookId(null);
    }
    setActiveTab('borrowings');
    setBorrowingsSubTab('issue');
  };

  const openReturnFlow = () => {
    setActiveTab('borrowings');
    setBorrowingsSubTab('return');
  };

  const openHistoryFlow = () => {
    setActiveTab('borrowings');
    setBorrowingsSubTab('history');
  };

  // CRUD handlers
  const handleBookFormSubmit = (input: BookFormInput, editingId?: number): string | null => {
    const result = editingId
      ? bookService.updateBook({ ...input, id: editingId })
      : bookService.addBook(input);

    if (!result.ok) {
      return result.error ?? 'Could not save book.';
    }

    refreshData();
    setBookFormOpen(false);
    setEditingBook(null);
    showToast(
      'success',
      editingId
        ? `Updated "${input.title.trim()}".`
        : `Added "${input.title.trim()}" to the catalog.`
    );
    return null;
  };

  const requestDeleteBook = (book: BookRecord) => {
    setConfirmState({
      title: 'Delete Book',
      description: `Are you sure you want to remove "${book.title}" from the catalog? Returned borrowing history for this title will also be cleared.`,
      confirmLabel: 'Delete Book',
      onConfirm: () => {
        const result = bookService.deleteBook(book.id);
        setConfirmState(null);
        if (!result.ok) {
          showToast('error', result.error ?? 'Could not delete book.');
          return;
        }
        if (selectedBookId === book.id) {
          setSelectedBookId(null);
        }
        refreshData();
        showToast('success', `Removed "${book.title}".`);
      },
    });
  };

  const handleMemberFormSubmit = (input: MemberFormInput, editingId?: number): string | null => {
    const existing = editingId ? memberService.getById(editingId) : null;
    const result =
      editingId && existing
        ? memberService.updateMember({
            ...input,
            id: editingId,
            registrationDate: input.registrationDate || existing.registrationDate,
          })
        : memberService.addMember(input);

    if (!result.ok) {
      return result.error ?? 'Could not save member.';
    }

    refreshData();
    setMemberFormOpen(false);
    setEditingMember(null);
    showToast(
      'success',
      editingId
        ? `Updated profile for ${input.name.trim()}.`
        : `Registered ${input.name.trim()} as a library member.`
    );
    return null;
  };

  const requestDeleteMember = (member: MemberRecord) => {
    setConfirmState({
      title: 'Delete Member',
      description: `Remove ${member.name} (ID #${member.id}) from the member directory? Deletion is blocked if they currently have active borrowed books.`,
      confirmLabel: 'Delete Member',
      onConfirm: () => {
        const result = memberService.deleteMember(member.id);
        setConfirmState(null);
        if (!result.ok) {
          showToast('error', result.error ?? 'Could not delete member.');
          return;
        }
        if (historyMemberId === member.id) {
          setHistoryMemberId(null);
        }
        refreshData();
        showToast('success', `Deleted member ${member.name}.`);
      },
    });
  };

  const handleIssueBook = (params: {
    bookId: number;
    memberId: number;
    issueDate: string;
    dueDate: string;
  }): string | null => {
    const result = borrowingService.issueBook(params);
    if (!result.ok) {
      return result.error ?? 'Unable to issue book.';
    }
    const book = snapshot.books.find((b) => b.id === params.bookId);
    const member = snapshot.members.find((m) => m.id === params.memberId);
    refreshData();
    showToast(
      'success',
      `Issued "${book?.title ?? 'Book'}" to ${member?.name ?? 'member'}.`
    );
    return null;
  };

  const handleReturnBook = (borrowingId: number) => {
    const record = enrichedBorrowings.find((b) => b.id === borrowingId);
    const result = borrowingService.returnBook(borrowingId);
    if (!result.ok) {
      showToast('error', result.error ?? 'Could not process return.');
      return;
    }
    refreshData();
    showToast(
      'success',
      `Returned "${record?.bookTitle ?? 'book'}". Available copy count updated.`
    );
  };

  // Exports & reset
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(db.getSnapshot(), null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'library_database_backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('success', 'Downloaded JSON backup of the library database.');
  };

  const handleExportBooksCsv = () => {
    const headers = [
      'ID',
      'Title',
      'Author',
      'ISBN',
      'Category',
      'Publisher',
      'Publication Year',
      'Total Copies',
      'Available Copies',
    ];
    const rows = snapshot.books.map((b) =>
      [
        b.id,
        b.title,
        b.author,
        b.isbn,
        b.category,
        b.publisher,
        b.publicationYear,
        b.totalCopies,
        b.availableCopies,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'library_books_catalog.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('success', 'Downloaded books catalog CSV.');
  };

  const requestResetDatabase = () => {
    setConfirmState({
      title: 'Reset Sample Database',
      description:
        'This will replace your current local library records with the original sample catalog, members, and borrowing history.',
      confirmLabel: 'Reset Data',
      onConfirm: () => {
        db.resetDatabase();
        refreshData();
        setConfirmState(null);
        showToast('info', 'Restored sample library data.');
      },
    });
  };

  const navItems: {
    id: MainTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'members', label: 'Members', icon: Users },
    {
      id: 'borrowings',
      label: 'Borrowings',
      icon: ArrowLeftRight,
      badge: activeLoanCount > 0 ? activeLoanCount : undefined,
    },
    { id: 'more', label: 'More', icon: MoreHorizontal },
  ];

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#263238]">
      {/* Desktop Sidebar Rail */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#263238]/10 bg-white lg:flex">
        <div className="flex h-20 items-center gap-3 px-6 border-b border-[#263238]/8">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#263B55] text-[#D4A373]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <span className="block truncate font-display text-base font-semibold leading-tight text-[#263B55]">
              Library System
            </span>
          </div>
        </div>

        <nav aria-label="Primary navigation" className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToTab(item.id)}
                className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#263B55] text-white'
                    : 'text-[#263238]/75 hover:bg-[#F6F5F1] hover:text-[#263238]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? 'text-[#D4A373]' : 'text-[#52796F]'
                    }`}
                  />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      active ? 'text-[#D4A373]' : 'text-[#263238]/50'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="my-4 border-t border-[#263238]/8 pt-4 space-y-1">
            <button
              type="button"
              onClick={openSearch}
              className={`flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'more' && moreSubView === 'search'
                  ? 'bg-[#EAE7DF] text-[#263B55]'
                  : 'text-[#263238]/70 hover:bg-[#F6F5F1] hover:text-[#263238]'
              }`}
            >
              <Search className="h-4 w-4 shrink-0 text-[#52796F]" />
              Search Catalog
            </button>
            <button
              type="button"
              onClick={openFlutterSource}
              className={`flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'more' && moreSubView === 'flutter'
                  ? 'bg-[#EAE7DF] text-[#263B55]'
                  : 'text-[#263238]/70 hover:bg-[#F6F5F1] hover:text-[#263238]'
              }`}
            >
              <Code2 className="h-4 w-4 shrink-0 text-[#52796F]" />
              Flutter Source
            </button>
          </div>
        </nav>

        <div className="border-t border-[#263238]/8 px-6 py-4 text-xs text-[#263238]/55 tabular-nums">
          <p className="font-medium text-[#263238]/75">
            {snapshot.books.length} books · {snapshot.members.length} members
          </p>
          <p className="mt-0.5">Saved on this device</p>
        </div>
      </aside>

      {/* Mobile Compact Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#263238]/8 bg-[#F6F5F1]/95 px-4 backdrop-blur-md lg:hidden">
        <button
          type="button"
          onClick={() => goToTab('dashboard')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#263B55] text-[#D4A373]">
            <BookOpen className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-semibold text-[#263B55]">
            Library System
          </span>
        </button>

        <button
          type="button"
          onClick={openSearch}
          aria-label="Search books"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#263B55] hover:bg-[#EAE7DF] cursor-pointer"
        >
          <Search className="h-5 w-5" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="px-4 pb-24 pt-6 sm:px-6 lg:ml-64 lg:px-10 lg:pb-12 lg:pt-8">
        <div className="mx-auto max-w-6xl">
          {activeTab === 'dashboard' && (
            <DashboardScreen
              books={snapshot.books}
              membersCount={snapshot.members.length}
              borrowings={enrichedBorrowings}
              onAddBook={() => {
                setEditingBook(null);
                setBookFormOpen(true);
              }}
              onViewBooks={() => goToTab('books')}
              onIssueBook={() => openIssueFlow()}
              onReturnBook={openReturnFlow}
              onManageMembers={() => goToTab('members')}
              onOpenSearch={openSearch}
              onViewHistory={openHistoryFlow}
              onSelectBook={(book) => setSelectedBookId(book.id)}
            />
          )}

          {activeTab === 'books' && (
            <BooksScreen
              books={snapshot.books}
              onAddBook={() => {
                setEditingBook(null);
                setBookFormOpen(true);
              }}
              onViewBook={(book) => setSelectedBookId(book.id)}
              onEditBook={(book) => {
                setEditingBook(book);
                setBookFormOpen(true);
              }}
              onDeleteBook={requestDeleteBook}
            />
          )}

          {activeTab === 'members' && (
            <MembersScreen
              members={snapshot.members}
              borrowings={enrichedBorrowings}
              onAddMember={() => {
                setEditingMember(null);
                setMemberFormOpen(true);
              }}
              onEditMember={(member) => {
                setEditingMember(member);
                setMemberFormOpen(true);
              }}
              onDeleteMember={requestDeleteMember}
              onViewHistory={(member) => setHistoryMemberId(member.id)}
            />
          )}

          {activeTab === 'borrowings' && (
            <BorrowingsScreen
              activeSubTab={borrowingsSubTab}
              onChangeSubTab={setBorrowingsSubTab}
              books={snapshot.books}
              members={snapshot.members}
              borrowings={enrichedBorrowings}
              preselectedBookId={preselectedIssueBookId}
              onClearPreselectedBook={() => setPreselectedIssueBookId(null)}
              onIssueBook={handleIssueBook}
              onReturnBook={handleReturnBook}
            />
          )}

          {activeTab === 'more' && moreSubView === 'menu' && (
            <MoreScreen
              booksCount={snapshot.books.length}
              membersCount={snapshot.members.length}
              borrowingsCount={snapshot.borrowings.length}
              onOpenSearch={openSearch}
              onOpenIssue={() => openIssueFlow()}
              onOpenReturn={openReturnFlow}
              onOpenHistory={openHistoryFlow}
              onOpenFlutterSource={openFlutterSource}
              onExportJson={handleExportJson}
              onExportBooksCsv={handleExportBooksCsv}
              onResetDatabase={requestResetDatabase}
            />
          )}

          {activeTab === 'more' && moreSubView === 'search' && (
            <SearchScreen
              books={snapshot.books}
              onBack={() => setMoreSubView('menu')}
              onSelectBook={(book) => setSelectedBookId(book.id)}
            />
          )}

          {activeTab === 'more' && moreSubView === 'flutter' && (
            <FlutterProjectScreen
              onBack={() => setMoreSubView('menu')}
              onNotify={(msg) => showToast('success', msg)}
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar (5 Tabs) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#263238]/10 bg-white/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goToTab(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active ? 'text-[#263B55]' : 'text-[#263238]/55'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span
                  className={`text-[10px] tracking-tight whitespace-nowrap ${
                    active ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals */}
      <BookFormModal
        open={bookFormOpen}
        editingBook={editingBook}
        nextBookId={snapshot.counters.bookId}
        onClose={() => {
          setBookFormOpen(false);
          setEditingBook(null);
        }}
        onSubmit={handleBookFormSubmit}
      />

      <BookDetailsModal
        book={selectedBook}
        borrowings={enrichedBorrowings}
        onClose={() => setSelectedBookId(null)}
        onEdit={(book) => {
          setSelectedBookId(null);
          setEditingBook(book);
          setBookFormOpen(true);
        }}
        onDelete={requestDeleteBook}
        onIssue={(bookId) => openIssueFlow(bookId)}
      />

      <MemberFormModal
        open={memberFormOpen}
        editingMember={editingMember}
        nextMemberId={snapshot.counters.memberId}
        onClose={() => {
          setMemberFormOpen(false);
          setEditingMember(null);
        }}
        onSubmit={handleMemberFormSubmit}
      />

      <MemberHistoryModal
        member={historyMember}
        borrowings={enrichedBorrowings}
        onClose={() => setHistoryMemberId(null)}
        onReturnBook={handleReturnBook}
      />

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title ?? ''}
        description={confirmState?.description ?? ''}
        confirmLabel={confirmState?.confirmLabel}
        onConfirm={() => confirmState?.onConfirm()}
        onCancel={() => setConfirmState(null)}
      />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
