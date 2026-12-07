// ONE place for contact values. Leave a value undefined and its button is disabled with a demo notice.
// Never put a made-up number here. whatsapp: international format, digits only, e.g. '96170123456' (country code, no + or spaces).
export type ContactConfig = { whatsapp?: string; email?: string; hoursText: string };
export const CONTACT: ContactConfig = {
  whatsapp: '96170769793',
  email: undefined,
  hoursText: 'Demo hours: Monday to Saturday (not real opening times)',
};
// Opening WhatsApp is NOT a sent message: the person reviews and presses send themselves.
export const waLink = (n: string, text?: string) => `https://wa.me/${n.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
