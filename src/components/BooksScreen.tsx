import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  Pencil,
  Plus,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import { BookRecord } from '../types';
import { BookCoverArt } from './BookCoverArt';

interface BooksScreenProps {
  books: BookRecord[];
  onAddBook: () => void;
  onViewBook: (book: BookRecord) => void;
  onEditBook: (book: BookRecord) => void;
  onDeleteBook: (book: BookRecord) => void;
}

type SortMode = 'title-asc' | 'title-desc' | 'year-desc' | 'available-desc';
type AvailabilityFilter = 'All' | 'Available' | 'Out';

export function BooksScreen({
  books,
  onAddBook,
  onViewBook,
  onEditBook,
  onDeleteBook,
}: BooksScreenProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [availability, setAvailability] = useState<AvailabilityFilter>('All');
  const [sortBy, setSortBy] = useState<SortMode>('title-asc');

  const categories = useMemo(() => {
    const unique = new Set(books.map((b) => b.category));
    return ['All', ...Array.from(unique).sort()];
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = books.filter((book) => {
      if (category !== 'All' && book.category !== category) return false;
      if (availability === 'Available' && book.availableCopies <= 0) return false;
      if (availability === 'Out' && book.availableCopies > 0) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'year-desc':
          return b.publicationYear - a.publicationYear;
        case 'available-desc':
          return b.availableCopies - a.availableCopies;
        case 'title-asc':
        default:
          return a.title.localeCompare(b.title);
      }
    });
  }, [books, query, category, availability, sortBy]);

  return (
    <div className="space-y-6 animate-soft-enter">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#263238] sm:text-3xl">
            Book Catalog
          </h1>
          <p className="mt-1 text-sm text-[#263238]/65 tabular-nums">
            Showing {filteredBooks.length} of {books.length} registered titles
          </p>
        </div>
        <button
          type="button"
          onClick={onAddBook}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#263B55] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2E42] whitespace-nowrap cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Book
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263238]/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, or ISBN..."
              aria-label="Search books"
              className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] pl-10 pr-4 text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:ring-2 focus:ring-[#263B55]/30"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/30 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <div className="relative">
              <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#263238]/45" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label="Sort books"
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] pl-8 pr-3 text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/30 cursor-pointer"
              >
                <option value="title-asc">Title A–Z</option>
                <option value="title-desc">Title Z–A</option>
                <option value="year-desc">Newest</option>
                <option value="available-desc">Available</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-[#F6F5F1] p-1 md:col-span-2">
            {([
              { id: 'All', label: 'All' },
              { id: 'Available', label: 'In' },
              { id: 'Out', label: 'Out' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAvailability(tab.id)}
                className={`min-h-[36px] flex-1 rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  availability === tab.id
                    ? 'bg-white text-[#263B55] shadow-sm'
                    : 'text-[#263238]/60 hover:text-[#263238]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book Cards Grid */}
      {filteredBooks.length === 0 ? (
        <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
          <BookOpen className="mx-auto h-10 w-10 text-[#263B55]/30" />
          <h3 className="mt-4 font-display text-lg font-semibold text-[#263238]">
            No matching books found
          </h3>
          <p className="mt-1 text-sm text-[#263238]/60">
            Try adjusting your search or filters, or register a new book.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setAvailability('All');
            }}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-xl bg-[#F6F5F1] px-4 py-2 text-sm font-medium text-[#263B55] hover:bg-[#E7E4DC] cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredBooks.map((book) => {
            const isAvailable = book.availableCopies > 0;
            return (
              <article
                key={book.id}
                className="group flex gap-4 rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(38,59,85,0.06)] transition-shadow hover:shadow-[0_6px_18px_rgba(38,59,85,0.09)]"
              >
                <button
                  type="button"
                  onClick={() => onViewBook(book)}
                  className="w-24 shrink-0 self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B55] rounded-xl"
                >
                  <BookCoverArt
                    title={book.title}
                    author={book.author}
                    category={book.category}
                    compact
                    className="aspect-[3/4] w-full"
                  />
                </button>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#263238]/55 truncate">
                      {book.category}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="tabular-nums">{book.publicationYear}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onViewBook(book)}
                      className="mt-1 block w-full text-left cursor-pointer"
                    >
                      <h3 className="font-display text-base font-semibold leading-snug text-[#263238] line-clamp-2 group-hover:text-[#263B55]">
                        {book.title}
                      </h3>
                    </button>
                    <p className="mt-0.5 truncate text-xs text-[#263238]/70">
                      {book.author}
                    </p>
                    <p className="mt-2 truncate font-mono text-[11px] text-[#263238]/50 tabular-nums">
                      ISBN {book.isbn}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#263238]/8 pt-3">
                    <div className="min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isAvailable ? 'text-[#36A77A]' : 'text-[#D9534F]'
                        }`}
                      >
                        {isAvailable ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span className="truncate">
                          {isAvailable ? 'Available' : 'Borrowed Out'}
                        </span>
                      </span>
                      <p className="text-[11px] text-[#263238]/55 tabular-nums">
                        {book.availableCopies} / {book.totalCopies} copies
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEditBook(book)}
                        aria-label={`Edit ${book.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#263238]/60 transition-colors hover:bg-[#F6F5F1] hover:text-[#263B55] cursor-pointer"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteBook(book)}
                        aria-label={`Delete ${book.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#263238]/60 transition-colors hover:bg-[#D9534F]/10 hover:text-[#D9534F] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
