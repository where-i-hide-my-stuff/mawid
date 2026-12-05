import { faqs } from '../data/demo';
import { contact } from '../config/contact';
import { CallButton, EmailLink, WhatsAppButton } from '../ui/ContactButtons';
import { Urgent } from '../ui/Urgent';

export function Contact() {
  return (
    <section className="block">
      <h1>Contact and questions</h1>
      <Urgent />
      <h2 className="h3">Reach the clinic</h2>
      <div className="row"><CallButton /><WhatsAppButton /></div>
      <p>Email: <EmailLink /></p>
      <p className="muted">{contact.hoursText}</p>
      <h2 style={{ marginBlockStart: 32 }}>Frequently asked questions</h2>
      {faqs.map(f => <details key={f.id}><summary>{f.question}</summary><p className="muted">{f.answer}</p></details>)}
    </section>
  );
}
