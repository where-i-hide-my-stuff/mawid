// ONE place for contact values. Leave a value undefined and its button is disabled with a demo notice.
// Never put a made-up number here. Format examples: phone '+000 00 000 000', whatsapp '+00000000000' (digits).
export type ContactConfig = { phone?: string; whatsapp?: string; email?: string; hoursText: string };
export const CONTACT: ContactConfig = {
  phone: undefined,
  whatsapp: undefined,
  email: undefined,
  hoursText: 'Demo hours: Monday to Saturday (not real opening times)',
};
export const waLink = (n: string) => `https://wa.me/${n.replace(/\D/g, '')}`;
