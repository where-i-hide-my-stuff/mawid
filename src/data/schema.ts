import { z } from 'zod';

export const Specialty = z.object({ id: z.string(), name: z.string(), shortDescription: z.string() });
export const Doctor = z.object({
  id: z.string(), displayName: z.string(), specialtyId: z.string(),
  languages: z.array(z.string()).min(1), bio: z.string(), availabilityNote: z.string(),
});
export const Faq = z.object({ id: z.string(), question: z.string(), answer: z.string() });

export const DAYS = ['Any day', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
export const TIMES = ['Morning', 'Afternoon', 'Evening', 'Any time'] as const;

// Mock only: nothing is sent or stored anywhere.
export const BookingStep1 = z.object({ specialtyId: z.string().min(1, 'Choose a specialty, or choose "Not sure".') });
export const BookingStep2 = z.object({
  preferredDay: z.enum(DAYS, { errorMap: () => ({ message: 'Choose a day that suits you.' }) }),
  preferredTime: z.enum(TIMES, { errorMap: () => ({ message: 'Choose a time of day that suits you.' }) }),
});
export const BookingStep3 = z.object({
  name: z.string().trim().min(2, 'Enter your name so we know who to ask for.').max(80, 'That name is too long (80 characters at most).'),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, 'Enter a full phone number so we can reach you.'),
  note: z.string().max(300, 'Please keep the note under 300 characters.').optional(),
});
export const BookingRequest = BookingStep1.merge(BookingStep2).merge(BookingStep3);

export type Specialty = z.infer<typeof Specialty>;
export type Doctor = z.infer<typeof Doctor>;
export type Faq = z.infer<typeof Faq>;
export type BookingRequest = z.infer<typeof BookingRequest>;
