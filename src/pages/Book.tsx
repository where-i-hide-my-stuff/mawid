import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { ZodTypeAny } from 'zod';
import { specialtyName, specialties } from '../data/demo';
import { BookingStep1, BookingStep2, BookingStep3, DAYS, TIMES } from '../data/schema';
import { CallButton, WhatsAppButton } from '../ui/ContactButtons';
import { Urgent } from '../ui/Urgent';

type Form = { specialtyId: string; preferredDay: string; preferredTime: string; name: string; phone: string; note: string };
type Err = { field: string; msg: string };
const EMPTY: Form = { specialtyId: '', preferredDay: '', preferredTime: '', name: '', phone: '', note: '' };
const SCHEMAS: Record<number, ZodTypeAny> = { 1: BookingStep1, 2: BookingStep2, 3: BookingStep3 };
const TITLES = ['What do you need?', 'When suits you?', 'How can we reach you?'];

function Choice({ items, value, onPick, label }: { items: readonly (readonly [string, string])[]; value: string; onPick: (v: string) => void; label: string }) {
  return (
    <div className="row" role="group" aria-label={label}>
      {items.map(([v, n]) => <button key={v} type="button" className="chip" aria-pressed={value === v} onClick={() => onPick(v)}>{n}</button>)}
    </div>
  );
}

export function Book() {
  const [params] = useSearchParams();
  // remount when the preset changes so a new ?specialty= link always starts the form fresh
  return <BookForm key={params.get('specialty') ?? ''} />;
}

function BookForm() {
  const [params] = useSearchParams();
  const preset = params.get('specialty') ?? '';
  const valid = specialties.some(s => s.id === preset) || preset === 'not-sure';
  const [f, setF] = useState<Form>({ ...EMPTY, specialtyId: valid ? preset : '' });
  const [step, setStep] = useState(valid ? 2 : 1); // 1-3 questions, 4 review, 5 result
  const [errs, setErrs] = useState<Err[]>([]);
  const summary = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const set = (k: keyof Form, v: string) => { setF(p => ({ ...p, [k]: v })); setErrs(e => e.filter(x => x.field !== k)); };
  const errOf = (k: string) => errs.find(e => e.field === k)?.msg;

  useEffect(() => { if (errs.length) summary.current?.focus(); }, [errs]);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [step]);

  function next() {
    if (step > 3) return;
    const r = SCHEMAS[step].safeParse({ ...f, note: f.note || undefined });
    if (!r.success) { setErrs(r.error.issues.map(i => ({ field: String(i.path[0]), msg: i.message }))); return; }
    setErrs([]); setStep(step + 1);
  }
  const back = () => { setErrs([]); setStep(s => Math.max(1, s - 1)); };
  const restart = () => { setF(EMPTY); setErrs([]); setStep(1); };

  if (step === 5) return (
    <section className="block">
      <h1 ref={heading} tabIndex={-1}>Request received by this demo</h1>
      <div className="notice success" role="status"><b aria-hidden="true">✓</b>
        <div><b>Nothing was sent or saved.</b><br />This site is a design prototype with no backend. A real clinic would now contact {f.name || 'you'} on {f.phone} to confirm.</div></div>
      <p className="muted">If you need a real appointment, contact the clinic directly:</p>
      <div className="row"><CallButton /><WhatsAppButton /></div>
      <p><button type="button" className="btn ghost" onClick={restart}>Start another request</button> <Link to="/">Back to home</Link></p>
    </section>
  );

  return (
    <section className="block book">
      <h1>Request an appointment</h1>
      <Urgent />
      <p className="muted" aria-live="polite">{step <= 3 ? `Step ${step} of 3` : 'Review your request'}</p>
      <ol className="dots" aria-hidden="true">{[1, 2, 3].map(n => <li key={n} className={n <= step ? 'on' : ''} />)}</ol>

      {errs.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="notice danger" style={{ marginBlock: 16 }}>
          <b aria-hidden="true">!</b>
          <div><b>Please fix {errs.length === 1 ? 'this' : 'these'} before continuing:</b>
            <ul>{errs.map(e => <li key={e.field}><a href={'#f-' + e.field}>{e.msg}</a></li>)}</ul></div>
        </div>
      )}

      {step === 1 && (
        <div id="f-specialtyId"><h2 ref={heading} tabIndex={-1} className="h3">{TITLES[0]}</h2>
          <Choice label="Specialty" value={f.specialtyId} onPick={v => set('specialtyId', v)}
            items={[...specialties.map(s => [s.id, s.name] as const), ['not-sure', 'Not sure'] as const]} />
          {errOf('specialtyId') && <p className="msg">{errOf('specialtyId')}</p>}</div>
      )}

      {step === 2 && (
        <div><h2 ref={heading} tabIndex={-1} className="h3">{TITLES[1]}</h2>
          <div id="f-preferredDay"><p><b>Day</b></p><Choice label="Preferred day" value={f.preferredDay} onPick={v => set('preferredDay', v)} items={DAYS.map(d => [d, d] as const)} />
            {errOf('preferredDay') && <p className="msg">{errOf('preferredDay')}</p>}</div>
          <div id="f-preferredTime" style={{ marginBlockStart: 16 }}><p><b>Time of day</b></p><Choice label="Preferred time" value={f.preferredTime} onPick={v => set('preferredTime', v)} items={TIMES.map(t => [t, t] as const)} />
            {errOf('preferredTime') && <p className="msg">{errOf('preferredTime')}</p>}</div></div>
      )}

      {step === 3 && (
        <div className="stack"><h2 ref={heading} tabIndex={-1} className="h3">{TITLES[2]}</h2>
          <div className={'field' + (errOf('name') ? ' err' : '')}><label htmlFor="f-name">Your name</label>
            <input id="f-name" autoComplete="name" value={f.name} aria-invalid={!!errOf('name')} aria-describedby={errOf('name') ? 'e-name' : undefined} onChange={e => set('name', e.target.value)} />
            {errOf('name') && <span id="e-name" className="msg">{errOf('name')}</span>}</div>
          <div className={'field' + (errOf('phone') ? ' err' : '')}><label htmlFor="f-phone">Phone number</label>
            <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} aria-invalid={!!errOf('phone')} aria-describedby={'h-phone' + (errOf('phone') ? ' e-phone' : '')} onChange={e => set('phone', e.target.value)} />
            <span id="h-phone" className="hint">The number the clinic should call or message.</span>
            {errOf('phone') && <span id="e-phone" className="msg">{errOf('phone')}</span>}</div>
          <div className={'field' + (errOf('note') ? ' err' : '')}><label htmlFor="f-note">Short note (optional)</label>
            <textarea id="f-note" rows={3} value={f.note} aria-describedby={'h-note' + (errOf('note') ? ' e-note' : '')} onChange={e => set('note', e.target.value)} />
            <span id="h-note" className="hint">Please do not write medical history or personal ID numbers here.</span>
            {errOf('note') && <span id="e-note" className="msg">{errOf('note')}</span>}</div></div>
      )}

      {step === 4 && (
        <div><h2 ref={heading} tabIndex={-1} className="h3">Check your request</h2>
          <dl className="review">
            <dt>Specialty</dt><dd>{specialtyName(f.specialtyId)}</dd>
            <dt>Day</dt><dd>{f.preferredDay}</dd><dt>Time</dt><dd>{f.preferredTime}</dd>
            <dt>Name</dt><dd>{f.name}</dd><dt>Phone</dt><dd>{f.phone}</dd>
            {f.note && <><dt>Note</dt><dd>{f.note}</dd></>}
          </dl>
          <p className="demo">This is a demo. Submitting does not send anything.</p></div>
      )}

      <div className="row" style={{ marginBlockStart: 24 }}>
        {step > 1 && <button type="button" className="btn secondary" onClick={back}>Back</button>}
        {step < 4 && <button type="button" className="btn" onClick={next}>Next</button>}
        {step === 4 && <button type="button" className="btn" onClick={() => setStep(5)}>Submit demo request</button>}
      </div>
    </section>
  );
}
