import { Link } from 'react-router-dom';
import { copy } from '../content/copy';
import { useTitle } from '../lib/useTitle';
export function NotFound() {
  useTitle('Page not found');
  return (<section className="wrap block"><h1 className="h1s">{copy.notFound.title}</h1><p className="muted">{copy.notFound.text}</p>
    <div className="row"><Link className="btn" to="/book">{copy.actions.request}</Link><Link className="btn secondary" to="/">{copy.nav.home}</Link><Link className="btn secondary" to="/contact">{copy.nav.contact}</Link></div></section>);
}
