import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { BookRecord } from '../types';
import { BookCoverArt } from './BookCoverArt';

interface SearchScreenProps {
  books: BookRecord[];
  onBack?: () => void;
  onSelectBook: (book: BookRecord) => void;
}

export function SearchScreen({ books, onBack, onSelectBook }: SearchScreenProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [availability, setAvailability] = useState<'All' | 'Available' | 'Out'>('All');

  const categories = useMemo(() => {
    const unique = new Set(books.map((b) => b.category));
    return ['All', ...Array.from(unique).sort()];
  }, [books]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qDigits = query.replace(/[^0-9Xx]/g, '').toLowerCase();
    return books.filter((book) => {
      if (category !== 'All' && book.category !== category) return false;
      if (availability === 'Available' && book.availableCopies <= 0) return false;
      if (availability === 'Out' && book.availableCopies > 0) return false;
      if (!q) return true;
      const isbnDigits = book.isbn.replace(/[^0-9Xx]/g, '').toLowerCase();
      return (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q) ||
        (qDigits.length >= 3 && isbnDigits.includes(qDigits))
      );
    });
  }, [books, query, category, availability]);

  return (
    <div className="space-y-6 animate-soft-enter">
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#263238] shadow-sm hover:bg-[#EAE7DF] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#263238]">
            Search Catalog
          </h1>
          <p className="text-xs text-[#263238]/60 tabular-nums">
            Instant lookup by title, author, or ISBN
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(38,59,85,0.06)] space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#263B55]/50" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, author name, or ISBN..."
            className="min-h-[50px] w-full rounded-xl bg-[#F6F5F1] pl-12 pr-11 text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#263238]/50 hover:bg-[#EAE7DF] hover:text-[#263238] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter category"
            className="min-h-[40px] rounded-xl bg-[#F6F5F1] px-3.5 text-xs font-medium text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/30 cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-xl bg-[#F6F5F1] p-1">
            {([
              { id: 'All', label: 'All Status' },
              { id: 'Available', label: 'Available' },
              { id: 'Out', label: 'Borrowed Out' },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAvailability(tab.id)}
                className={`min-h-[32px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  availability === tab.id
                    ? 'bg-white text-[#263B55] shadow-sm'
                    : 'text-[#263238]/60 hover:text-[#263238]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="ml-auto text-xs text-[#263238]/55 tabular-nums">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </span>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
          <Search className="mx-auto h-9 w-9 text-[#263B55]/25" />
          <p className="mt-3 font-display text-base font-semibold text-[#263238]">
            No books matched your query
          </p>
          <p className="mt-1 text-xs text-[#263238]/60">
            Try searching a different keyword, author last name, or ISBN digits.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[#263238]/8 rounded-2xl bg-white shadow-[0_1px_3px_rgba(38,59,85,0.06)] overflow-hidden">
          {results.map((book) => {
            const isAvailable = book.availableCopies > 0;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onSelectBook(book)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F6F5F1]/60 cursor-pointer"
              >
                <div className="w-12 shrink-0">
                  <BookCoverArt
                    title={book.title}
                    author={book.author}
                    category={book.category}
                    compact
                    className="aspect-[3/4] w-full rounded-lg"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-base font-semibold text-[#263238]">
                    {book.title}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[#263238]/65">
                    {book.author} · {book.category} ·{' '}
                    <span className="font-mono tabular-nums">{book.isbn}</span>
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isAvailable ? 'text-[#36A77A]' : 'text-[#D9534F]'
                    }`}
                  >
                    {isAvailable ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {isAvailable ? 'Available' : 'Out'}
                  </span>
                  <p className="mt-0.5 text-[11px] text-[#263238]/55 tabular-nums">
                    {book.availableCopies}/{book.totalCopies} copies
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
