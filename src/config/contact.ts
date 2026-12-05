// Single source for contact values (SPEC section 3).
// A missing value stays undefined: its button renders disabled with a demo notice.
// Never put a made-up number here.
export type ContactConfig = {
  phoneNumber?: string;    // e.g. '+000 00 000 000' (digits and + only are used for links)
  whatsappNumber?: string; // international format
  email?: string;
  hoursText: string;
};

export const contact: ContactConfig = {
  phoneNumber: undefined,
  whatsappNumber: undefined,
  email: undefined,
  hoursText: 'Demo hours: Monday to Saturday, 9:00 to 18:00 (placeholder, not real opening times).',
};
