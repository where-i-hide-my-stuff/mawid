import { useState } from 'react';
import { Link } from 'react-router-dom';
import { doctors, specialties } from '../data/demo';
import { DoctorCard } from '../ui/DoctorCard';
import { CallButton } from '../ui/ContactButtons';

export function Doctors() {
  const [sel, setSel] = useState<string | null>(null);
  const shown = sel ? doctors.filter(d => d.specialtyId === sel) : doctors;
  return (
    <section className="block">
      <h1>Doctors and specialties <span className="badge">Demo</span></h1>
      <p className="muted">Filter by specialty. All people and notes here are placeholders.</p>
      <div className="row" role="group" aria-label="Filter by specialty" style={{ marginBlock: 16 }}>
        <button type="button" className="chip" aria-pressed={sel === null} onClick={() => setSel(null)}>All</button>
        {specialties.map(s => <button key={s.id} type="button" className="chip" aria-pressed={sel === s.id} onClick={() => setSel(sel === s.id ? null : s.id)}>{s.name}</button>)}
      </div>
      <p role="status" className="demo">{shown.length} {shown.length === 1 ? 'doctor' : 'doctors'} shown.</p>
      {shown.length ? <div className="grid cards">{shown.map(d => <DoctorCard key={d.id} d={d} />)}</div> : (
        <div className="empty"><h2 className="h3">No doctors match</h2><p className="muted">Try clearing the filter, or call us and we will help.</p>
          <div className="row" style={{ justifyContent: 'center' }}><button type="button" className="btn secondary" onClick={() => setSel(null)}>Clear filter</button><CallButton /></div></div>
      )}
      <aside className="card help" style={{ marginBlockStart: 32 }}>
        <h2 className="h3">Not sure which specialty?</h2>
        <p className="muted">Start a request, choose "Not sure" and add a short note. The clinic will guide you.</p>
        <Link className="btn" to="/book?specialty=not-sure">Request appointment</Link>
      </aside>
    </section>
  );
}
