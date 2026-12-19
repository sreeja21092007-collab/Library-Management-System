import { useMemo, useState } from 'react';
import {
  History,
  Mail,
  Pencil,
  Phone,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { formatReadableDate } from '../database/databaseHelper';
import { EnrichedBorrowing, MemberRecord } from '../types';

interface MembersScreenProps {
  members: MemberRecord[];
  borrowings: EnrichedBorrowing[];
  onAddMember: () => void;
  onEditMember: (member: MemberRecord) => void;
  onDeleteMember: (member: MemberRecord) => void;
  onViewHistory: (member: MemberRecord) => void;
}

export function MembersScreen({
  members,
  borrowings,
  onAddMember,
  onEditMember,
  onDeleteMember,
  onViewHistory,
}: MembersScreenProps) {
  const [query, setQuery] = useState('');

  const activeByMember = useMemo(() => {
    const map = new Map<number, number>();
    for (const loan of borrowings) {
      if (loan.status === 'Borrowed') {
        map.set(loan.memberId, (map.get(loan.memberId) ?? 0) + 1);
      }
    }
    return map;
  }, [borrowings]);

  const totalByMember = useMemo(() => {
    const map = new Map<number, number>();
    for (const loan of borrowings) {
      map.set(loan.memberId, (map.get(loan.memberId) ?? 0) + 1);
    }
    return map;
  }, [borrowings]);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        String(m.id) === q
    );
  }, [members, query]);

  return (
    <div className="space-y-6 animate-soft-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-[#263238] sm:text-3xl">
            Library Members
          </h1>
          <p className="mt-1 text-sm text-[#263238]/65 tabular-nums">
            {members.length} registered {members.length === 1 ? 'member' : 'members'}
          </p>
        </div>
        <button
          type="button"
          onClick={onAddMember}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#263B55] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2E42] whitespace-nowrap cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Register Member
        </button>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#263238]/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by member name, email, department, or ID..."
            aria-label="Search members"
            className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] pl-10 pr-4 text-sm text-[#263238] placeholder:text-[#263238]/45 focus:outline-none focus:ring-2 focus:ring-[#263B55]/30"
          />
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
          <Users className="mx-auto h-10 w-10 text-[#263B55]/30" />
          <h3 className="mt-4 font-display text-lg font-semibold text-[#263238]">
            No matching members found
          </h3>
          <p className="mt-1 text-sm text-[#263238]/60">
            Adjust your search or register a new library member.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredMembers.map((member) => {
            const activeCount = activeByMember.get(member.id) ?? 0;
            const totalCount = totalByMember.get(member.id) ?? 0;
            const initials = member.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();

            return (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(38,59,85,0.06)] transition-shadow hover:shadow-[0_6px_18px_rgba(38,59,85,0.08)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#263B55]/10 font-display text-sm font-semibold text-[#263B55]">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-base font-semibold text-[#263238]">
                          {member.name}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#263238]/60">
                          {member.department}
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span className="font-mono tabular-nums">ID #{member.id}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-semibold tabular-nums ${
                        activeCount > 0 ? 'text-[#263B55]' : 'text-[#36A77A]'
                      }`}
                    >
                      {activeCount > 0
                        ? `${activeCount} active`
                        : 'Clear'}
                    </span>
                  </div>

                  <div className="mt-4 space-y-1.5 text-xs text-[#263238]/70">
                    <p className="flex items-center gap-2 truncate">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#52796F]" />
                      <span className="truncate">{member.email}</span>
                    </p>
                    <p className="flex items-center gap-2 truncate tabular-nums">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#52796F]" />
                      <span>{member.phone}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#263238]/8 pt-3.5">
                  <span className="text-xs text-[#263238]/55 tabular-nums">
                    Joined {formatReadableDate(member.registrationDate)} · {totalCount}{' '}
                    {totalCount === 1 ? 'loan' : 'loans'}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onViewHistory(member)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-[#263B55] hover:bg-[#F6F5F1] whitespace-nowrap cursor-pointer"
                    >
                      <History className="h-3.5 w-3.5" />
                      History
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditMember(member)}
                      aria-label={`Edit ${member.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[#263238]/60 hover:bg-[#F6F5F1] hover:text-[#263B55] cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteMember(member)}
                      aria-label={`Delete ${member.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[#263238]/60 hover:bg-[#D9534F]/10 hover:text-[#D9534F] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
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
