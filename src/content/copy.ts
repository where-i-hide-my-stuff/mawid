// All interface text, English. Typed so a missing key is a compile error. Plain, friendly, no hype.
export const copy = {
  brand: 'Mawid',
  demoBanner: 'Demo site. Names, doctors, hours and contact details are placeholders. Nothing you enter is sent or saved.',
  nav: { home: 'Home', doctors: 'Doctors', book: 'Book', contact: 'Contact', style: 'Style', skip: 'Skip to content' },
  actions: { whatsapp: 'WhatsApp', whatsappSend: 'Open WhatsApp with this request', request: 'Request appointment', next: 'Next', back: 'Back', startOver: 'Start over', continueBooking: 'Continue', clearFilters: 'Clear filters', sendDemo: 'Submit request (demo)' },
  notSet: 'Number not set yet (demo)',
  home: {
    title: 'See a doctor this week.',
    lead: 'Tell us what you need. Our team will contact you to confirm.',
    specialtyQ: 'What do you need?', dayQ: 'When suits you?',
    howTitle: 'How it works',
    how: [
      ['Tell us what you need', 'Pick a specialty, or choose “Not sure” and we will help.'],
      ['Choose a time that suits you', 'A day and a part of the day. No exact slot needed.'],
      ['We contact you', 'Our team calls or messages you to confirm. Nothing is booked until they do.'],
    ] as [string, string][],
    doctorsTitle: 'Our doctors (demo)', allDoctors: 'See all doctors',
    helpTitle: 'Prefer to message us?', helpText: 'You can always message us on WhatsApp. We are happy to book for you.',
  },
  doctors: {
    title: 'Doctors and specialties', lead: 'These doctors are demo content. Availability shown here is not real.',
    filter: 'Filter by specialty', all: 'All', requestWith: 'Request with',
    emptyTitle: 'No doctors match', emptyText: 'Try clearing the filters, or message us on WhatsApp and we will help.',
    notSureTitle: 'Not sure which specialty?', notSureText: 'Choose “Not sure” when you request an appointment. We will point you to the right doctor.',
    languages: 'Languages', demoNote: 'Demo availability note',
  },
  book: {
    title: 'Request an appointment', stepOf: (n: number) => `Step ${n} of 3`,
    s1: 'What do you need?', s2: 'When suits you?', s3: 'How do we reach you?',
    day: 'Day', period: 'Part of the day', name: 'Your name', namePh: 'Full name', nameHint: 'How you would like us to call you.',
    phone: 'WhatsApp or phone number', phoneHint: 'We will use this to confirm your request.', note: 'Anything we should know? (optional)', noteHint: 'Keep it short. Please do not share medical history here.',
    errorsTitle: 'Please fix these before continuing',
    e: { specialty: 'Choose what you need, or “Not sure”.', day: 'Choose a day, or “Any day”.', period: 'Choose a part of the day.', name: 'Enter your name (2 to 80 characters).', phone: 'Enter a phone number with 7 to 15 digits.', note: 'Please keep the note under 200 characters.' },
    resultTitle: 'This is a demo: nothing was sent',
    resultText: 'On the real site, our team would contact you to confirm. This prototype does not send or save anything. If you need a doctor now, message the clinic on WhatsApp.',
    whatsappHint: 'This opens WhatsApp with a message you can read and edit. Nothing is sent until you press send in WhatsApp.',
    summary: 'Your request (not sent)', urgentTitle: 'Emergency?', urgentText: 'If this is an emergency, contact your local emergency services. Do not use this form.',
    loading: 'Checking…',
  },
  contact: {
    title: 'Contact us', lead: 'Message us on WhatsApp any time. We reply during opening hours.',
    emailLabel: 'Email', hoursLabel: 'Opening hours', faqTitle: 'Questions people ask',
  },
  notFound: { title: 'We could not find that page', text: 'Try one of these instead.' },
  footer: 'Mawid is a placeholder name for a design prototype.',
} as const;
export type Copy = typeof copy;
