import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BOOK_CATEGORIES, BookFormInput } from '../services/bookService';
import { BookRecord } from '../types';

interface BookFormModalProps {
  open: boolean;
  editingBook: BookRecord | null;
  nextBookId: number;
  onClose: () => void;
  onSubmit: (input: BookFormInput, editingId?: number) => string | null;
}

export function BookFormModal({
  open,
  editingBook,
  nextBookId,
  onClose,
  onSubmit,
}: BookFormModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [category, setCategory] = useState(BOOK_CATEGORIES[0]);
  const [publisher, setPublisher] = useState('');
  const [publicationYear, setPublicationYear] = useState(String(new Date().getFullYear()));
  const [totalCopies, setTotalCopies] = useState('3');
  const [availableCopies, setAvailableCopies] = useState('3');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setIsbn(editingBook.isbn);
      setCategory(editingBook.category);
      setPublisher(editingBook.publisher);
      setPublicationYear(String(editingBook.publicationYear));
      setTotalCopies(String(editingBook.totalCopies));
      setAvailableCopies(String(editingBook.availableCopies));
    } else {
      setTitle('');
      setAuthor('');
      setIsbn('');
      setCategory(BOOK_CATEGORIES[0]);
      setPublisher('');
      setPublicationYear(String(new Date().getFullYear()));
      setTotalCopies('3');
      setAvailableCopies('3');
    }
    setError(null);
  }, [open, editingBook]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = onSubmit(
      {
        title,
        author,
        isbn,
        category,
        publisher,
        publicationYear: Number(publicationYear),
        totalCopies: Number(totalCopies),
        availableCopies: Number(availableCopies),
      },
      editingBook?.id
    );
    if (err) {
      setError(err);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#182535]/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-form-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl animate-soft-enter"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#263238]/10 pb-4">
          <div>
            <h2
              id="book-form-title"
              className="font-display text-xl font-semibold text-[#263238]"
            >
              {editingBook ? 'Edit Book Details' : 'Add New Book'}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#263238]/55 tabular-nums">
              Book ID #{editingBook ? editingBook.id : nextBookId}
              {!editingBook && ' · Auto-generated'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#263238]/50 hover:bg-[#F6F5F1] hover:text-[#263238] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-[#D9534F]/10 px-4 py-3 text-sm font-medium text-[#A9312D]"
            >
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
              Book Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Operating System Concepts"
              className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Author Name *
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g., Abraham Silberschatz"
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                ISBN *
              </label>
              <input
                type="text"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                placeholder="978-0-13-235088-4"
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 font-mono text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/35 cursor-pointer"
              >
                {BOOK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Publisher
              </label>
              <input
                type="text"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                placeholder="e.g., MIT Press"
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Year *
              </label>
              <input
                type="number"
                value={publicationYear}
                onChange={(e) => setPublicationYear(e.target.value)}
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Total Copies *
              </label>
              <input
                type="number"
                min={1}
                value={totalCopies}
                onChange={(e) => {
                  const val = e.target.value;
                  setTotalCopies(val);
                  if (!editingBook) {
                    setAvailableCopies(val);
                  }
                }}
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Available *
              </label>
              <input
                type="number"
                min={0}
                value={availableCopies}
                onChange={(e) => setAvailableCopies(e.target.value)}
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#263238]/10">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium text-[#263238]/75 hover:bg-[#F6F5F1] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-[#263B55] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D2E42] cursor-pointer"
            >
              {editingBook ? 'Save Changes' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
