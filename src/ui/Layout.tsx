import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { copy } from '../content/copy';
import { ContactButton, ContactNote } from './ContactButton';
import { ThemeSwitcher } from './ThemeSwitcher';
export function Layout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }); }, [pathname]);
  const n = copy.nav;
  return (
    <>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); main.current?.focus(); }}>{n.skip}</a>
      <p className="banner">{copy.demoBanner}</p>
      <header className="site-header">
        <div className="wrap bar">
          <Link to="/" className="logo" aria-label={`${copy.brand} home`}>Maw<i>i</i>d</Link>
          <nav aria-label="Main"><ul className="nav">
            {([['/', n.home], ['/doctors', n.doctors], ['/book', n.book], ['/contact', n.contact]] as const).map(([to, l]) => <li key={to}><NavLink to={to} end={to === '/'}>{l}</NavLink></li>)}
          </ul></nav>
          <div className="bar-actions"><ContactButton kind="call" /><ContactButton kind="whatsapp" /></div>
        </div>
        <details className="style-panel wrap"><summary>{n.style}: mood, color, light or dark</summary><ThemeSwitcher /></details>
      </header>
      <main id="main" ref={main} tabIndex={-1} className="main"><Outlet /></main>
      <footer className="wrap foot"><ContactNote /><p className="demo">{copy.footer}</p></footer>
      <div className="mobile-bar" role="region" aria-label="Quick actions">
        <ContactButton kind="call" block /><ContactButton kind="whatsapp" block /><Link className="btn block" to="/book">{copy.actions.request}</Link>
      </div>
    </>
  );
}
