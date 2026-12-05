import { Link } from 'react-router-dom';
import { CallButton, WhatsAppButton } from '../ui/ContactButtons';

export function NotFound() {
  return (
    <section className="block">
      <h1>We could not find that page</h1>
      <p className="muted">Here are three ways to get where you wanted.</p>
      <div className="row"><Link className="btn" to="/book">Request appointment</Link><CallButton /><WhatsAppButton /></div>
      <p><Link to="/">Back to home</Link></p>
    </section>
  );
}
