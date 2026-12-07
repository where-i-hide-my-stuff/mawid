import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { copy } from '../content/copy';
import { doctors, specialties } from '../content/data';
import { DAYS } from '../lib/booking';
import { useTitle } from '../lib/useTitle';
import { Avatar } from '../ui/Avatar';
import { ContactButton } from '../ui/ContactButton';
export function Home() {
  useTitle('Home');
  const h = copy.home; const nav = useNavigate();
  const [spec, setSpec] = useState(''); const [day, setDay] = useState('');
  const go = () => nav(`/book?s=${encodeURIComponent(spec)}&d=${encodeURIComponent(day)}`);
  return (
    <>
      <section className="wrap hero">
        <h1 className="rise" style={{ '--i': 0 } as React.CSSProperties}>{h.title}</h1>
        <p className="muted lead rise" style={{ '--i': 1 } as React.CSSProperties}>{h.lead}</p>
        <div className="card hero-card rise" style={{ '--i': 2 } as React.CSSProperties}>
          <fieldset className="step"><legend><span className="dot" aria-hidden="true">1</span>{h.specialtyQ}</legend>
            <div className="chips">{[...specialties, { id: 'unsure', name: 'Not sure', blurb: '' }].map(s => <button key={s.id} type="button" className="chip" aria-pressed={spec === s.id} onClick={() => setSpec(s.id)}>{s.name}</button>)}</div></fieldset>
          <fieldset className="step"><legend><span className="dot" aria-hidden="true">2</span>{h.dayQ}</legend>
            <div className="chips">{DAYS.map(d => <button key={d} type="button" className="chip" aria-pressed={day === d} onClick={() => setDay(d)}>{d}</button>)}</div></fieldset>
          <div className="step go"><button type="button" className="btn big" onClick={go}>{copy.actions.continueBooking}</button><p className="demo">Next you enter your name and phone. Nothing is sent from this demo.</p></div>
        </div>
      </section>
      <section className="wrap block" aria-labelledby="how"><h2 id="how">{h.howTitle}</h2>
        <ol className="how">{h.how.map(([t, d], i) => <li key={t} className="rise" style={{ '--i': i } as React.CSSProperties}><span className="dot" aria-hidden="true">{i + 1}</span><b>{t}</b><span className="muted">{d}</span></li>)}</ol></section>
      <section className="wrap block" aria-labelledby="docs"><h2 id="docs">{h.doctorsTitle}</h2>
        <div className="grid3">{doctors.slice(0, 3).map(d => (
          <article key={d.id} className="card lift"><Avatar name={d.name} /><h3>{d.name}</h3><p className="muted">{specialties.find(s => s.id === d.specialtyId)?.name}</p><p className="demo">{d.availability}</p></article>))}</div>
        <p><Link to="/doctors" className="btn secondary">{h.allDoctors}</Link></p></section>
      <section className="wrap block help"><h2>{h.helpTitle}</h2><p className="muted">{h.helpText}</p><div className="row"><ContactButton kind="call" variant="primary" /><ContactButton kind="whatsapp" /></div></section>
    </>
  );
}
