import { Link } from 'react-router-dom';
import { doctors, faqs, specialties } from '../data/demo';
import { DoctorCard } from '../ui/DoctorCard';
import { CallButton, EmailLink, WhatsAppButton } from '../ui/ContactButtons';
import { contact } from '../config/contact';

export function Home() {
  return (
    <>
      <section className="block first">
        <h1>Request an appointment in three short steps.</h1>
        <div className="card start">
          <h2 className="h3">What do you need?</h2>
          <div className="row" role="group" aria-label="Choose a specialty to start">
            {specialties.map(s => <Link key={s.id} className="chip" to={`/book?specialty=${s.id}`}>{s.name}</Link>)}
            <Link className="chip" to="/book?specialty=not-sure">Not sure</Link>
          </div>
          <div className="row" style={{ marginBlockStart: 16 }}>
            <Link className="btn" to="/book">Request appointment</Link><CallButton /><WhatsAppButton />
          </div>
        </div>
        <p className="demo">Demo content. Prefer to talk? Call or WhatsApp works on every page once the clinic adds its numbers.</p>
      </section>

      <section className="block" aria-labelledby="how">
        <h2 id="how">How it works</h2>
        <ol className="steps">
          <li><b>1. Tell us what you need</b><span className="muted">Pick a specialty, or say you are not sure.</span></li>
          <li><b>2. Say when suits you</b><span className="muted">A day and a time of day. No need to be exact.</span></li>
          <li><b>3. Leave your name and phone</b><span className="muted">The clinic contacts you to confirm. Nothing is booked until they do.</span></li>
        </ol>
      </section>

      <section className="block" aria-labelledby="docs">
        <h2 id="docs">Doctors <span className="badge">Demo</span></h2>
        <div className="grid cards">{doctors.slice(0, 3).map(d => <DoctorCard key={d.id} d={d} />)}</div>
        <p><Link className="btn secondary" to="/doctors">See all doctors and specialties</Link></p>
      </section>

      <section className="block" aria-labelledby="faq">
        <h2 id="faq">Common questions</h2>
        {faqs.slice(0, 2).map(f => <details key={f.id}><summary>{f.question}</summary><p className="muted">{f.answer}</p></details>)}
        <p><Link to="/contact">More questions and contact details</Link></p>
      </section>

      <section className="block" aria-labelledby="strip">
        <h2 id="strip" className="h3">Contact</h2>
        <p className="muted">{contact.hoursText}</p>
        <div className="row"><CallButton /><WhatsAppButton /><EmailLink /></div>
      </section>
    </>
  );
}
