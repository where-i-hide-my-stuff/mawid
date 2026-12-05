import { useEffect, useState } from 'react';
import { useTheme } from '../theme/theme';
import { ThemeSwitcher } from '../ui/ThemeSwitcher';
import { ratio } from '../ui/contrast';

const TOKENS: [string, string, string][] = [
  ['--bg', 'Page background', '--ink'], ['--surface', 'Cards and fields', '--ink'], ['--ink', 'Main text', '--bg'],
  ['--ink-muted', 'Secondary text', '--bg'], ['--accent', 'Main action', '--on-accent'], ['--border', 'Field borders', '--bg'],
  ['--danger', 'Errors', '--bg'], ['--success', 'Success', '--bg'],
];
function useTokenValues() {
  const { theme } = useTheme();
  const [v, setV] = useState<Record<string, string>>({});
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    const next: Record<string, string> = {};
    [...TOKENS.map(t => t[0]), '--on-accent'].forEach(k => { next[k] = cs.getPropertyValue(k).trim(); });
    setV(next);
  }, [theme]);
  return v;
}
function Chip({ children }: { children: string }) {
  const [on, setOn] = useState(false);
  return <button type="button" className="chip" aria-pressed={on} onClick={() => setOn(!on)}>{children}</button>;
}
function Tabs() {
  const [i, setI] = useState(0);
  const names = ['Doctors', 'Specialties', 'Hours'];
  return (
    <div className="tabs">
      <div role="tablist" aria-label="Demo tabs">
        {names.map((n, k) => <button key={n} role="tab" id={'t' + k} aria-selected={i === k} aria-controls={'p' + k} tabIndex={i === k ? 0 : -1}
          onClick={() => setI(k)} onKeyDown={e => { if (e.key === 'ArrowRight') setI((i + 1) % 3); if (e.key === 'ArrowLeft') setI((i + 2) % 3); }}>{n}</button>)}
      </div>
      <div role="tabpanel" id={'p' + i} aria-labelledby={'t' + i} style={{ paddingBlock: 16 }}><p className="muted">Demo panel for “{names[i]}”. Content is placeholder text.</p></div>
    </div>
  );
}
export function DesignSystem() {
  const v = useTokenValues();
  const [err, setErr] = useState(true);
  return (
    <>
      <ThemeSwitcher />
      <main id="main" className="wrap">
        <section className="block">
          <h1 style={{ fontSize: 'clamp(2.25rem,6vw,4rem)' }}>Mawid design system</h1>
          <p className="muted">Demo content. Switch mood, base color and light or dark above; every swatch and ratio below updates live.</p>
        </section>

        <section className="block" aria-labelledby="colors"><h2 id="colors">Color tokens</h2>
          <div className="grid">{TOKENS.map(([k, label, against]) => (
            <div className="swatch" key={k}><i style={{ background: `var(${k})` }} />
              <div><b>{k}</b><br />{label}<br /><span className="demo">{v[k]} · {v[k] && v[against] ? ratio(v[k], v[against]).toFixed(2) : '–'}:1 vs {against}</span></div></div>
          ))}</div>
        </section>

        <section className="block" aria-labelledby="buttons"><h2 id="buttons">Buttons</h2>
          <div className="row">
            <button className="btn">Request appointment</button><button className="btn secondary">Call us</button><button className="btn ghost">WhatsApp</button>
            <button className="btn" disabled>Disabled</button><button className="btn" aria-busy="true"><span className="spin" aria-hidden="true" />Sending demo…</button>
          </div>
          <p className="demo">Missing contact values render as disabled buttons with a demo notice, never a made-up number.</p>
        </section>

        <section className="block" aria-labelledby="forms"><h2 id="forms">Form fields</h2>
          <div className="row" style={{ alignItems: 'start', gap: 32 }}>
            <div className="field"><label htmlFor="n1">Your name</label><input id="n1" placeholder="Full name" /><span className="hint">As you would like us to call you.</span></div>
            <div className={'field' + (err ? ' err' : '')}><label htmlFor="n2">Phone number</label>
              <input id="n2" aria-invalid={err} aria-describedby="m2" defaultValue="12 34" onChange={() => setErr(false)} />
              {err && <span id="m2" className="msg" role="alert">Enter a full phone number so we can reach you.</span>}</div>
            <div className="field"><label htmlFor="n3">Doctor (unavailable)</label><input id="n3" disabled defaultValue="Choose a specialty first" /></div>
          </div>
        </section>

        <section className="block" aria-labelledby="chips"><h2 id="chips">Chips, badges and notices</h2>
          <div className="row"><Chip>General doctor</Chip><Chip>Pediatrics</Chip><Chip>Dermatology</Chip><Chip>Not sure</Chip></div>
          <div className="row" style={{ marginBlock: 16 }}>
            <span className="badge">Demo</span><span className="badge" style={{ color: 'var(--success)' }}>✓ Available</span><span className="badge" style={{ color: 'var(--danger)' }}>✕ Fully booked</span>
          </div>
          <div className="notice danger" role="alert"><b aria-hidden="true">!</b><div><b>Emergency?</b><br />If this is an emergency, contact your local emergency services. Do not use this form.</div></div>
        </section>

        <section className="block" aria-labelledby="cards"><h2 id="cards">Card, tabs, accordion, empty state</h2>
          <div className="row" style={{ alignItems: 'start', gap: 32 }}>
            <div className="card"><h3 style={{ marginBlockStart: 0 }}>Dr. Demo Name</h3><p className="muted">General doctor · Languages: English (demo)</p><button className="btn">Request appointment</button></div>
            <div style={{ flex: 1, minInlineSize: 260 }}><Tabs />
              <details><summary>How does a request work?</summary><p className="muted">You send a request, our team contacts you to confirm. Nothing is booked until they do (demo text).</p></details>
              <details><summary>Can I call instead?</summary><p className="muted">Yes. Call and WhatsApp stay visible on every screen.</p></details></div>
          </div>
          <div className="empty" style={{ marginBlockStart: 24 }}><h3 style={{ marginBlockStart: 0 }}>No doctors match</h3><p className="muted">Try clearing the filters, or call us and we will help.</p><button className="btn secondary">Clear filters</button></div>
        </section>
        <p className="demo" style={{ paddingBlockEnd: 48 }}>Not built yet in this pass: dialog, drawer, toast, table, select, checkbox, nav. They follow in the next step.</p>
      </main>
    </>
  );
}
