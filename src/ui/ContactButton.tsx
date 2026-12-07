import { CONTACT, waLink } from '../config/contact';
import { copy } from '../content/copy';
type Kind = 'call' | 'whatsapp';
export function ContactButton({ kind, variant = 'secondary', block }: { kind: Kind; variant?: 'primary' | 'secondary'; block?: boolean }) {
  const value = kind === 'call' ? CONTACT.phone : CONTACT.whatsapp;
  const label = kind === 'call' ? copy.actions.call : copy.actions.whatsapp;
  const cls = `btn ${variant === 'secondary' ? 'secondary' : ''} ${block ? 'block' : ''}`;
  if (!value) return <button type="button" className={cls} aria-disabled="true" aria-describedby="demo-contact-note" onClick={e => e.preventDefault()}>{label}</button>;
  const href = kind === 'call' ? `tel:${value.replace(/[^\d+]/g, '')}` : waLink(value);
  return <a className={cls} href={href} {...(kind === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>;
}
export function ContactNote() { return <p id="demo-contact-note" className="demo">{copy.notSet}. Set it in src/config/contact.ts.</p>; }
