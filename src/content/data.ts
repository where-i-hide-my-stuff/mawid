import { z } from 'zod';
const Specialty = z.object({ id: z.string(), name: z.string(), blurb: z.string() });
const Doctor = z.object({ id: z.string(), name: z.string(), specialtyId: z.string(), languages: z.array(z.string()), bio: z.string(), availability: z.string() });
const Faq = z.object({ id: z.string(), q: z.string(), a: z.string() });
export type Specialty = z.infer<typeof Specialty>; export type Doctor = z.infer<typeof Doctor>; export type Faq = z.infer<typeof Faq>;
// DEMO CONTENT. No ratings, reviews, credentials or awards.
export const specialties: Specialty[] = z.array(Specialty).parse([
  { id: 'general', name: 'General doctor', blurb: 'First visit, check-ups and everyday health questions.' },
  { id: 'pediatrics', name: 'Pediatrics', blurb: 'Care for babies, children and teenagers.' },
  { id: 'dermatology', name: 'Dermatology', blurb: 'Skin, hair and nail concerns.' },
  { id: 'cardiology', name: 'Cardiology', blurb: 'Heart and blood pressure care.' },
]);
export const doctors: Doctor[] = z.array(Doctor).parse([
  { id: 'd1', name: 'Dr. Alex Demo', specialtyId: 'general', languages: ['English'], bio: 'Placeholder biography for a general doctor.', availability: 'Weekday mornings (demo)' },
  { id: 'd2', name: 'Dr. Sam Sample', specialtyId: 'general', languages: ['English'], bio: 'Placeholder biography for a general doctor.', availability: 'Afternoons (demo)' },
  { id: 'd3', name: 'Dr. Robin Example', specialtyId: 'pediatrics', languages: ['English'], bio: 'Placeholder biography for a pediatrician.', availability: 'Tuesday to Saturday (demo)' },
  { id: 'd4', name: 'Dr. Jamie Placeholder', specialtyId: 'dermatology', languages: ['English'], bio: 'Placeholder biography for a dermatologist.', availability: 'Monday, Wednesday (demo)' },
  { id: 'd5', name: 'Dr. Casey Mock', specialtyId: 'cardiology', languages: ['English'], bio: 'Placeholder biography for a cardiologist.', availability: 'Thursday and Friday (demo)' },
  { id: 'd6', name: 'Dr. Taylor Test', specialtyId: 'pediatrics', languages: ['English'], bio: 'Placeholder biography for a pediatrician.', availability: 'Mornings (demo)' },
]);
export const faqs: Faq[] = z.array(Faq).parse([
  { id: 'f1', q: 'How does a request work?', a: 'You send a request with your preferred day and time. Our team contacts you to confirm. Nothing is booked until they do.' },
  { id: 'f2', q: 'Can I call or message instead?', a: 'Yes. Call and WhatsApp stay available on every page, and our team can book for you.' },
  { id: 'f3', q: 'What if I do not know which specialty I need?', a: 'Choose “Not sure” and describe how you feel in a few words. We will point you to the right doctor.' },
  { id: 'f4', q: 'Is my information kept private?', a: 'This demo does not send or store anything. On the real site, only the details you enter would be shared with the clinic.' },
  { id: 'f5', q: 'What should I do in an emergency?', a: 'Contact your local emergency services right away. This site is not for emergencies.' },
]);
