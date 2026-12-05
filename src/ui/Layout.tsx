import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { CallButton, WhatsAppButton } from './ContactButtons';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Layout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => { // move focus to the page on navigation, but not on first load
    if (first.current) { first.current = false; return; }
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <header className="topbar">
        <div className="wrap bar">
          <Link to="/" className="logo" aria-label="Mawid, home">Mawid <span className="badge">Demo</span></Link>
          <nav aria-label="Main" className="nav">
            <NavLink to="/doctors">Doctors</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/book" className="btn nav-cta">Request appointment</NavLink>
          </nav>
          <div className="bar-contact"><CallButton /><WhatsAppButton /></div>
        </div>
      </header>
      <main id="main" tabIndex={-1} ref={main} className="wrap page"><Outlet /></main>
      <footer className="footer">
        <div className="wrap">
          <p className="demo">Mawid is a design prototype. All doctors, hours and text are demo content. Requests are not sent anywhere.</p>
          <details className="style-panel"><summary>Style options (mood, color, light or dark)</summary><ThemeSwitcher /></details>
          <p><Link to="/design-system">Design system</Link></p>
        </div>
      </footer>
      <nav aria-label="Quick actions" className="mobile-bar"><CallButton className="btn secondary" /><WhatsAppButton className="btn secondary" /><Link to="/book" className="btn">Request</Link></nav>
    </>
  );
}
