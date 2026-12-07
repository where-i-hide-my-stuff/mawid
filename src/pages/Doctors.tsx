import { useState } from 'react';
import { Link } from 'react-router-dom';
import { copy } from '../content/copy';
import { doctors, specialties } from '../content/data';
import { useTitle } from '../lib/useTitle';
import { Avatar } from '../ui/Avatar';
export function Doctors() {
  useTitle('Doctors');
  const d = copy.doctors; const [f, setF] = useState('');
  const list = doctors.filter(x => !f || x.specialtyId === f);
  return (
    <section className="wrap block">
      <h1 className="h1s">{d.title}</h1><p className="muted">{d.lead}</p>
      <div role="group" aria-label={d.filter} className="chips" style={{ marginBlock: 20 }}>
        <button type="button" className="chip" aria-pressed={f === ''} onClick={() => setF('')}>{d.all}</button>
        {specialties.map(s => <button key={s.id} type="button" className="chip" aria-pressed={f === s.id} onClick={() => setF(s.id)}>{s.name}</button>)}
      </div>
      <p className="demo" role="status">{list.length} {list.length === 1 ? 'doctor' : 'doctors'} shown</p>
      {list.length === 0 ? (
        <div className="empty"><h2 className="h3s">{d.emptyTitle}</h2><p className="muted">{d.emptyText}</p><button type="button" className="btn secondary" onClick={() => setF('')}>{copy.actions.clearFilters}</button></div>
      ) : (
        <div className="grid3">{list.map(x => (
          <article key={x.id} className="card lift"><Avatar name={x.name} /><h2 className="h3s">{x.name}</h2>
            <p className="muted">{specialties.find(s => s.id === x.specialtyId)?.name}</p><p>{x.bio}</p>
            <p className="demo">{d.languages}: {x.languages.join(', ')}<br />{d.demoNote}: {x.availability}</p>
            <Link className="btn" to={`/book?s=${x.specialtyId}`}>{d.requestWith} {x.name.replace('Dr. ', 'Dr. ')}</Link></article>))}</div>
      )}
      <aside className="card help-card"><h2 className="h3s">{d.notSureTitle}</h2><p className="muted">{d.notSureText}</p><Link className="btn secondary" to="/book?s=unsure">{copy.actions.request}</Link></aside>
    </section>
  );
}
