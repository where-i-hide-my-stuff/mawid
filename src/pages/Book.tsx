import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { copy } from '../content/copy';
import { specialties } from '../content/data';
import { DAYS, PERIODS, emptyDraft, validate, type Draft, type Errors } from '../lib/booking';
import { useTitle } from '../lib/useTitle';
import { ContactButton } from '../ui/ContactButton';
const b = copy.book;
const MSG: Record<keyof Draft, string> = { specialtyId: b.e.specialty, day: b.e.day, period: b.e.period, name: b.e.name, phone: b.e.phone, note: b.e.note };
const FIELD_ID: Record<keyof Draft, string> = { specialtyId: 'f-spec', day: 'f-day', period: 'f-period', name: 'f-name', phone: 'f-phone', note: 'f-note' };
export function Book() {
  useTitle('Request an appointment');
  const [q] = useSearchParams();
  const s0 = q.get('s') ?? ''; const d0 = q.get('d') ?? '';
  const okS = s0 === 'unsure' || specialties.some(s => s.id === s0);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(okS ? 2 : 1);
  const [d, setD] = useState<Draft>({ ...emptyDraft, specialtyId: okS ? s0 : '', day: (DAYS as readonly string[]).includes(d0) ? d0 : '' });
  const [err, setErr] = useState<Errors>({});
  const head = useRef<HTMLHeadingElement>(null); const summary = useRef<HTMLDivElement>(null);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => { setD(p => ({ ...p, [k]: v })); setErr(p => ({ ...p, [k]: undefined })); };
  const firstRun = useRef(true);
  useEffect(() => { if (firstRun.current) { firstRun.current = false; return; } head.current?.focus({ preventScroll: true }); }, [step]); // move focus only on step changes, not on first load
  const errKeys = (Object.keys(err) as (keyof Draft)[]).filter(k => err[k]);
  useEffect(() => { if (errKeys.length) summary.current?.focus(); }, [err]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => { if (step === 4) return; const e = validate(step, d, MSG); setErr(e); if (Object.keys(e).length === 0) setStep((step + 1) as 2 | 3 | 4); };
  const specName = d.specialtyId === 'unsure' ? 'Not sure' : specialties.find(s => s.id === d.specialtyId)?.name ?? '';
  const waText = `Hello, I would like to request an appointment.\nNeed: ${specName}\nWhen: ${d.day}, ${d.period.toLowerCase()}\nName: ${d.name}\nPhone: ${d.phone}${d.note ? `\nNote: ${d.note}` : ''}`;
  const titles = { 1: b.s1, 2: b.s2, 3: b.s3 } as const;
  return (
    <section className="wrap block book">
      <h1 className="h1s">{b.title}</h1>
      <div className="notice danger" role="note"><b aria-hidden="true">!</b><div><b>{b.urgentTitle}</b><br />{b.urgentText}</div></div>
      {step < 4 ? (
        <form className="card form" noValidate onSubmit={e => { e.preventDefault(); next(); }} key={step}>
          <p className="demo" aria-live="polite">{b.stepOf(step)}</p>
          <h2 ref={head} tabIndex={-1} className="h2s">{titles[step as 1 | 2 | 3]}</h2>
          {errKeys.length > 0 && (
            <div ref={summary} tabIndex={-1} role="alert" className="notice danger"><div><b>{b.errorsTitle}</b>
              <ul>{errKeys.map(k => <li key={k}><a href={`#${FIELD_ID[k]}`} onClick={ev => { ev.preventDefault(); document.getElementById(FIELD_ID[k])?.focus(); }}>{err[k]}</a></li>)}</ul></div></div>)}
          {step === 1 && (
            <div id="f-spec" tabIndex={-1} role="group" aria-label={b.s1} className="chips">
              {[...specialties, { id: 'unsure', name: 'Not sure', blurb: '' }].map(s => <button key={s.id} type="button" className="chip" aria-pressed={d.specialtyId === s.id} onClick={() => set('specialtyId', s.id)}>{s.name}</button>)}</div>)}
          {step === 2 && (<>
            <div className="field"><span id="l-day" className="lab">{b.day}</span>
              <div id="f-day" tabIndex={-1} role="group" aria-labelledby="l-day" className="chips">{DAYS.map(x => <button key={x} type="button" className="chip" aria-pressed={d.day === x} onClick={() => set('day', x)}>{x}</button>)}</div></div>
            <div className="field"><span id="l-per" className="lab">{b.period}</span>
              <div id="f-period" tabIndex={-1} role="group" aria-labelledby="l-per" className="chips">{PERIODS.map(x => <button key={x} type="button" className="chip" aria-pressed={d.period === x} onClick={() => set('period', x)}>{x}</button>)}</div></div></>)}
          {step === 3 && (<>
            <div className={'field' + (err.name ? ' err' : '')}><label htmlFor="f-name">{b.name}</label>
              <input id="f-name" autoComplete="name" placeholder={b.namePh} value={d.name} onChange={e => set('name', e.target.value)} aria-invalid={!!err.name} aria-describedby="h-name" />
              <span id="h-name" className="hint">{err.name ? <span className="msg">{err.name}</span> : b.nameHint}</span></div>
            <div className={'field' + (err.phone ? ' err' : '')}><label htmlFor="f-phone">{b.phone}</label>
              <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" value={d.phone} onChange={e => set('phone', e.target.value)} aria-invalid={!!err.phone} aria-describedby="h-phone" />
              <span id="h-phone" className="hint">{err.phone ? <span className="msg">{err.phone}</span> : b.phoneHint}</span></div>
            <div className={'field' + (err.note ? ' err' : '')}><label htmlFor="f-note">{b.note}</label>
              <textarea id="f-note" rows={3} value={d.note} onChange={e => set('note', e.target.value)} aria-invalid={!!err.note} aria-describedby="h-note" />
              <span id="h-note" className="hint">{err.note ? <span className="msg">{err.note}</span> : b.noteHint} ({d.note.length}/200)</span></div></>)}
          <div className="row">
            {step > 1 && <button type="button" className="btn secondary" onClick={() => { setErr({}); setStep((step - 1) as 1 | 2); }}>{copy.actions.back}</button>}
            <button type="submit" className="btn big">{step === 3 ? copy.actions.sendDemo : copy.actions.next}</button></div>
        </form>
      ) : (
        <div className="card form result rise" role="status">
          <div className="okmark" aria-hidden="true">✓</div>
          <h2 ref={head} tabIndex={-1} className="h2s">{b.resultTitle}</h2><p>{b.resultText}</p>
          <h3 className="h3s">{b.summary}</h3>
          <dl className="sum"><dt>Need</dt><dd>{specName}</dd><dt>When</dt><dd>{d.day}, {d.period.toLowerCase()}</dd><dt>Name</dt><dd>{d.name}</dd><dt>Phone</dt><dd>{d.phone}</dd>{d.note && <><dt>Note</dt><dd>{d.note}</dd></>}</dl>
          <p className="demo">{b.whatsappHint}</p>
          <div className="row"><ContactButton variant="primary" label={copy.actions.whatsappSend} text={waText} /><button type="button" className="btn ghost" onClick={() => { setD(emptyDraft); setErr({}); setStep(1); }}>{copy.actions.startOver}</button></div>
          <p><Link to="/">{copy.nav.home}</Link></p>
        </div>)}
    </section>
  );
}
