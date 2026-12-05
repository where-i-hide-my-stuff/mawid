import { Link } from 'react-router-dom';
import { initials, specialtyName } from '../data/demo';
import type { Doctor } from '../data/schema';

export function DoctorCard({ d }: { d: Doctor }) {
  return (
    <article className="card doctor">
      <div className="avatar" role="img" aria-label={'Placeholder picture for ' + d.displayName}>{initials(d.displayName)}</div>
      <div>
        <h3>{d.displayName} <span className="badge">Demo</span></h3>
        <p className="muted">{specialtyName(d.specialtyId)} · {d.languages.join(', ')}</p>
        <p>{d.bio}</p>
        <p className="demo">{d.availabilityNote}</p>
        <Link className="btn" to={`/book?specialty=${d.specialtyId}`}>Request appointment</Link>
      </div>
    </article>
  );
}
