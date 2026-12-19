import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getTodayISO } from '../database/databaseHelper';
import { MEMBER_DEPARTMENTS, MemberFormInput } from '../services/memberService';
import { MemberRecord } from '../types';

interface MemberFormModalProps {
  open: boolean;
  editingMember: MemberRecord | null;
  nextMemberId: number;
  onClose: () => void;
  onSubmit: (input: MemberFormInput, editingId?: number) => string | null;
}

export function MemberFormModal({
  open,
  editingMember,
  nextMemberId,
  onClose,
  onSubmit,
}: MemberFormModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(MEMBER_DEPARTMENTS[0]);
  const [registrationDate, setRegistrationDate] = useState(getTodayISO());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (editingMember) {
      setName(editingMember.name);
      setEmail(editingMember.email);
      setPhone(editingMember.phone);
      setDepartment(editingMember.department);
      setRegistrationDate(editingMember.registrationDate);
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setDepartment(MEMBER_DEPARTMENTS[0]);
      setRegistrationDate(getTodayISO());
    }
    setError(null);
  }, [open, editingMember]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = onSubmit(
      {
        name,
        email,
        phone,
        department,
        registrationDate,
      },
      editingMember?.id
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
        aria-labelledby="member-form-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl animate-soft-enter"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#263238]/10 pb-4">
          <div>
            <h2
              id="member-form-title"
              className="font-display text-xl font-semibold text-[#263238]"
            >
              {editingMember ? 'Edit Member Profile' : 'Register Library Member'}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#263238]/55 tabular-nums">
              Member ID #{editingMember ? editingMember.id : nextMemberId}
              {!editingMember && ' · Auto-generated'}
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
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Arjun Deshmukh"
              className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="arjun@university.edu"
              className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
              Phone Number *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] placeholder:text-[#263238]/40 focus:outline-none focus:ring-2 focus:ring-[#263B55]/35"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Department *
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="min-h-[44px] w-full rounded-xl bg-[#F6F5F1] px-3.5 text-sm text-[#263238] focus:outline-none focus:ring-2 focus:ring-[#263B55]/35 cursor-pointer"
              >
                {MEMBER_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#263238]/75">
                Registration Date
              </label>
              <input
                type="date"
                value={registrationDate}
                onChange={(e) => setRegistrationDate(e.target.value)}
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
              {editingMember ? 'Save Changes' : 'Register Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
