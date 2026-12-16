import { useState, useEffect } from 'react';
import { ArrowRight } from './Icons';

const links = [
  ['The Problem', '#problem'],
  ['AI', '#ai'],
  ['How I Work', '#how-i-work'],
  ['Services', '#services'],
  ['Work', '#work'],
  ['Testimonials', '#testimonials'],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => {
      setSolid(window.scrollY > 60);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className={`nav ${solid || open ? 'is-solid' : ''}`} aria-label="Main">
      <div className="nav-bar">
        <a href="#" className="nav-brand" onClick={() => setOpen(false)}>
          <b>STACKWRIGHT</b><span>SOLUTIONS</span>
        </a>

        <div className="nav-links">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </div>

        <div className="nav-end">
          <a href="#contact" className="nav-cta">Book a Call <ArrowRight size={12} strokeWidth={2.5} /></a>
          <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-menu"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}>
            <span /><span />
          </button>
        </div>
      </div>

      <div id="nav-menu" className="nav-menu" hidden={!open}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>

      <div className="nav-progress" style={{ width: `${progress}%` }} />
    </nav>
  );
}
