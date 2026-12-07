import { CONTACT, waLink } from '../config/contact';
import { copy } from '../content/copy';
export function ContactButton({ variant = 'secondary', block, text, label }: { variant?: 'primary' | 'secondary'; block?: boolean; text?: string; label?: string }) {
  const cls = `btn ${variant === 'secondary' ? 'secondary' : ''} ${block ? 'block' : ''}`;
  const name = label ?? copy.actions.whatsapp;
  if (!CONTACT.whatsapp) return <button type="button" className={cls} aria-disabled="true" aria-describedby="demo-contact-note" onClick={e => e.preventDefault()}>{name}</button>;
  return <a className={cls} href={waLink(CONTACT.whatsapp, text)} target="_blank" rel="noopener noreferrer">{name}</a>;
}
export function ContactNote() { return <p id="demo-contact-note" className="demo">{copy.notSet}. Set it in src/config/contact.ts.</p>; }
