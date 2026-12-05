// DEMO CONTENT. Every name, bio and note below is a placeholder (SPEC section 2).
import { z } from 'zod';
import { Doctor, Faq, Specialty } from './schema';

export const specialties = z.array(Specialty).parse([
  { id: 'general', name: 'General doctor', shortDescription: 'Check-ups and everyday health questions (demo text).' },
  { id: 'pediatrics', name: 'Pediatrics', shortDescription: 'Care for babies, children and teenagers (demo text).' },
  { id: 'dermatology', name: 'Dermatology', shortDescription: 'Skin, hair and nails (demo text).' },
  { id: 'cardiology', name: 'Cardiology', shortDescription: 'Heart and blood pressure (demo text).' },
]);

export const doctors = z.array(Doctor).parse([
  { id: 'd1', displayName: 'Dr. Demo One', specialtyId: 'general', languages: ['English', 'Arabic'], bio: 'Placeholder biography for demo purposes.', availabilityNote: 'Demo note: not live availability.' },
  { id: 'd2', displayName: 'Dr. Demo Two', specialtyId: 'general', languages: ['English'], bio: 'Placeholder biography for demo purposes.', availabilityNote: 'Demo note: not live availability.' },
  { id: 'd3', displayName: 'Dr. Demo Three', specialtyId: 'pediatrics', languages: ['English', 'Arabic'], bio: 'Placeholder biography for demo purposes.', availabilityNote: 'Demo note: not live availability.' },
  { id: 'd4', displayName: 'Dr. Demo Four', specialtyId: 'dermatology', languages: ['English', 'French'], bio: 'Placeholder biography for demo purposes.', availabilityNote: 'Demo note: not live availability.' },
  { id: 'd5', displayName: 'Dr. Demo Five', specialtyId: 'cardiology', languages: ['English'], bio: 'Placeholder biography for demo purposes.', availabilityNote: 'Demo note: not live availability.' },
  { id: 'd6', displayName: 'Dr. Demo Six', specialtyId: 'pediatrics', languages: ['Arabic', 'English'], bio: 'Placeholder biography for demo purposes.', availabilityNote: 'Demo note: not live availability.' },
]);

export const faqs = z.array(Faq).parse([
  { id: 'f1', question: 'How does a request work?', answer: 'You send a request with your preferred day and time. The clinic contacts you to confirm. Nothing is booked until they do (demo text).' },
  { id: 'f2', question: 'Can I call or message instead?', answer: 'Yes. Call and WhatsApp are available on every page once the clinic adds its contact details.' },
  { id: 'f3', question: 'I do not know which specialty I need.', answer: 'Choose "Not sure" on the first step and add a short note. The clinic will point you to the right doctor.' },
  { id: 'f4', question: 'Do I need an account?', answer: 'No. You only give your name, a phone number and when it suits you.' },
  { id: 'f5', question: 'What if it is urgent?', answer: 'For an emergency, contact your local emergency services. Do not use the request form.' },
]);

export const specialtyName = (id: string) => (id === 'not-sure' ? 'Not sure' : specialties.find(s => s.id === id)?.name ?? id);
export const initials = (name: string) => name.replace(/^Dr\.?\s*/i, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
