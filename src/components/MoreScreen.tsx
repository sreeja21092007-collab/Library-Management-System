import {
  ArrowLeftRight,
  ChevronRight,
  Code2,
  Download,
  FileSpreadsheet,
  History,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';

interface MoreScreenProps {
  booksCount: number;
  membersCount: number;
  borrowingsCount: number;
  onOpenSearch: () => void;
  onOpenIssue: () => void;
  onOpenReturn: () => void;
  onOpenHistory: () => void;
  onOpenFlutterSource: () => void;
  onExportJson: () => void;
  onExportBooksCsv: () => void;
  onResetDatabase: () => void;
}

export function MoreScreen({
  booksCount,
  membersCount,
  borrowingsCount,
  onOpenSearch,
  onOpenIssue,
  onOpenReturn,
  onOpenHistory,
  onOpenFlutterSource,
  onExportJson,
  onExportBooksCsv,
  onResetDatabase,
}: MoreScreenProps) {
  const workflowLinks = [
    {
      title: 'Search Catalog',
      subtitle: 'Search by title, author, ISBN, or category',
      icon: Search,
      onClick: onOpenSearch,
    },
    {
      title: 'Issue Book',
      subtitle: 'Record a new loan for a registered member',
      icon: ArrowLeftRight,
      onClick: onOpenIssue,
    },
    {
      title: 'Return Book',
      subtitle: 'Check in active borrowed books',
      icon: RotateCcw,
      onClick: onOpenReturn,
    },
    {
      title: 'Borrowing History',
      subtitle: 'Browse complete transaction ledger',
      icon: History,
      onClick: onOpenHistory,
    },
  ];

  return (
    <div className="space-y-6 animate-soft-enter">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#263238] sm:text-3xl">
          More Tools
        </h1>
        <p className="mt-1 text-sm text-[#263238]/65 tabular-nums">
          {booksCount} books · {membersCount} members · {borrowingsCount} transactions stored locally
        </p>
      </div>

      {/* Flutter Source Pack Feature Card */}
      <button
        type="button"
        onClick={onOpenFlutterSource}
        className="flex w-full items-center justify-between gap-4 rounded-2xl bg-[#263B55] p-6 text-left text-white shadow-sm transition-colors hover:bg-[#1D2E42] cursor-pointer"
      >
        <div className="flex items-start gap-4 min-w-0">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4A373] text-[#1D2B3C]">
            <Code2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-semibold">
              Flutter & Dart SQLite Project Pack
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-white/80">
              Browse, copy, or download the complete modular Flutter project (models, DatabaseHelper, services, screens, tests, pubspec.yaml, README.md) and Android APK build guide.
            </p>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-[#D4A373]" />
      </button>

      {/* Workflows */}
      <section className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
        <div className="border-b border-[#263238]/8 px-5 py-3.5">
          <h2 className="text-xs font-semibold text-[#263238]/55">
            Library Workflows
          </h2>
        </div>
        <div className="divide-y divide-[#263238]/8">
          {workflowLinks.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={item.onClick}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors hover:bg-[#F6F5F1]/60 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6F5F1] text-[#263B55]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#263238]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[#263238]/55">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#263238]/35" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Local Database Management */}
      <section className="overflow-hidden rounded-2xl bg-white shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
        <div className="border-b border-[#263238]/8 px-5 py-3.5">
          <h2 className="text-xs font-semibold text-[#263238]/55">
            Local Storage & Backups
          </h2>
        </div>
        <div className="divide-y divide-[#263238]/8">
          <button
            type="button"
            onClick={onExportBooksCsv}
            className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors hover:bg-[#F6F5F1]/60 cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#52796F]/12 text-[#52796F]">
                <FileSpreadsheet className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#263238]">
                  Export Books CSV
                </p>
                <p className="text-xs text-[#263238]/55">
                  Download catalog spreadsheet for reporting
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#263238]/35" />
          </button>

          <button
            type="button"
            onClick={onExportJson}
            className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors hover:bg-[#F6F5F1]/60 cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#263B55]/10 text-[#263B55]">
                <Download className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#263238]">
                  Export Full Backup (JSON)
                </p>
                <p className="text-xs text-[#263238]/55">
                  Includes books, members, and borrowing ledger
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#263238]/35" />
          </button>

          <button
            type="button"
            onClick={onResetDatabase}
            className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors hover:bg-[#D9534F]/5 cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D9534F]/10 text-[#D9534F]">
                <Trash2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#B8322E]">
                  Reset Sample Database
                </p>
                <p className="text-xs text-[#263238]/55">
                  Restore initial academic catalog, members, and loans
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#D9534F]/50" />
          </button>
        </div>
      </section>
    </div>
  );
}
