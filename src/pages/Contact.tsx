import { CONTACT } from '../config/contact';
import { copy } from '../content/copy';
import { faqs } from '../content/data';
import { useTitle } from '../lib/useTitle';
import { ContactButton } from '../ui/ContactButton';
export function Contact() {
  useTitle('Contact');
  const c = copy.contact;
  return (
    <section className="wrap block">
      <h1 className="h1s">{c.title}</h1><p className="muted">{c.lead}</p>
      <div className="row" style={{ marginBlock: 20 }}><ContactButton kind="call" variant="primary" /><ContactButton kind="whatsapp" />
        {CONTACT.email ? <a className="btn secondary" href={`mailto:${CONTACT.email}`}>{c.emailLabel}</a> : <button type="button" className="btn secondary" aria-disabled="true" aria-describedby="demo-contact-note" onClick={e => e.preventDefault()}>{c.emailLabel}</button>}</div>
      <p><b>{c.hoursLabel}:</b> {CONTACT.hoursText}</p>
      <div className="notice danger" role="note" style={{ marginBlock: 20 }}><b aria-hidden="true">!</b><div><b>{copy.book.urgentTitle}</b><br />{copy.book.urgentText}</div></div>
      <h2 className="h2s" style={{ marginBlockStart: 32 }}>{c.faqTitle}</h2>
      {faqs.map(f => <details key={f.id}><summary>{f.q}</summary><p className="muted">{f.a}</p></details>)}
    </section>
  );
}
