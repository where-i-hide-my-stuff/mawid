import { contact } from '../config/contact';

const digits = (s: string) => s.replace(/[^\d+]/g, '');

// Missing value: disabled button, visible "demo" reason, never a substitute number.
export function CallButton({ className = 'btn secondary' }: { className?: string }) {
  const n = contact.phoneNumber;
  if (n) return <a className={className} href={'tel:' + digits(n)}>Call us</a>;
  return <button type="button" className={className} aria-disabled="true" onClick={e => e.preventDefault()}>Call us <span className="demo-tag">(demo: number not set)</span></button>;
}

export function WhatsAppButton({ className = 'btn secondary' }: { className?: string }) {
  const n = contact.whatsappNumber;
  if (n) return <a className={className} href={'https://wa.me/' + digits(n).replace('+', '')} rel="noopener noreferrer" target="_blank">WhatsApp</a>;
  return <button type="button" className={className} aria-disabled="true" onClick={e => e.preventDefault()}>WhatsApp <span className="demo-tag">(demo: number not set)</span></button>;
}

export function EmailLink() {
  const e = contact.email;
  return e ? <a href={'mailto:' + e}>{e}</a> : <span className="muted">Email not set (demo placeholder)</span>;
}
