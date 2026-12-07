export type Draft = { specialtyId: string; day: string; period: string; name: string; phone: string; note: string };
export type Errors = Partial<Record<keyof Draft, string>>;
export const DAYS = ['Any day', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const PERIODS = ['Morning', 'Afternoon', 'Evening'] as const;
export const emptyDraft: Draft = { specialtyId: '', day: '', period: '', name: '', phone: '', note: '' };
export function digitsOf(s: string) { return s.replace(/\D/g, ''); }
export function validate(step: 1 | 2 | 3, d: Draft, msg: Record<keyof Draft, string>): Errors {
  const e: Errors = {};
  if (step === 1 && !d.specialtyId) e.specialtyId = msg.specialtyId;
  if (step === 2) { if (!d.day) e.day = msg.day; if (!d.period) e.period = msg.period; }
  if (step === 3) {
    const n = d.name.trim().length; if (n < 2 || n > 80) e.name = msg.name;
    const p = digitsOf(d.phone).length; if (p < 7 || p > 15) e.phone = msg.phone;
    if (d.note.length > 200) e.note = msg.note;
  }
  return e;
}
