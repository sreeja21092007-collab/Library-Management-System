import { DatabaseHelper, getTodayISO } from '../database/databaseHelper';
import { MemberRecord, ServiceResult } from '../types';

export interface MemberFormInput {
  id?: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  registrationDate?: string;
}

export const MEMBER_DEPARTMENTS = [
  'Computer Science',
  'Data Engineering',
  'Architecture',
  'English Literature',
  'Physics & Astronomy',
  'History',
  'Philosophy',
  'Mathematics',
  'Economics',
  'Faculty',
];

export class MemberService {
  private db = DatabaseHelper.getInstance();

  getAll(): MemberRecord[] {
    return this.db.getAllMembers();
  }

  getById(id: number): MemberRecord | null {
    return this.db.getMemberById(id);
  }

  private validate(input: MemberFormInput): string | null {
    if (!input.name.trim()) return 'Full name is required.';
    if (!input.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
      return 'Enter a valid email address.';
    }
    if (!input.phone.trim() || input.phone.replace(/\D/g, '').length < 7) {
      return 'Enter a valid phone number.';
    }
    if (!input.department.trim()) return 'Department is required.';
    return null;
  }

  addMember(input: MemberFormInput): ServiceResult<MemberRecord> {
    const validationError = this.validate(input);
    if (validationError) return { ok: false, error: validationError };

    try {
      const created = this.db.insertMember({
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        department: input.department.trim(),
        registrationDate: input.registrationDate || getTodayISO(),
      });
      return { ok: true, data: created };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to register member.',
      };
    }
  }

  updateMember(input: MemberFormInput & { id: number; registrationDate: string }): ServiceResult<MemberRecord> {
    const validationError = this.validate(input);
    if (validationError) return { ok: false, error: validationError };

    try {
      const updated = this.db.updateMember({
        id: input.id,
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        department: input.department.trim(),
        registrationDate: input.registrationDate,
      });
      return { ok: true, data: updated };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to update member.',
      };
    }
  }

  deleteMember(id: number): ServiceResult {
    try {
      this.db.deleteMember(id);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to delete member.',
      };
    }
  }
}

export const memberService = new MemberService();
