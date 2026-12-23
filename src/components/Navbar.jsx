import { useEffect, useState } from 'react';
import { navLinks } from '../data/site.js';
import { scrollToSection } from '../utils/navigation.js';

const Navbar = ({ cartCount, onOpenCart }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    // Sections load lazily, so keep looking until every nav target exists.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { 
        const { id } = entry.target;
        setActive((current) => (entry.isIntersecting ? id : current === id ? '' : current));
      });
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });
    const pending = new Set(['hero', ...navLinks.map((link) => link.id)]);
    const attach = () => {
      pending.forEach((id) => {
        const element = document.getElementById(id);
        if (element) { observer.observe(element); pending.delete(id); }
      });
      if (!pending.size) mutations.disconnect();
    };
    const mutations = new MutationObserver(attach);
    mutations.observe(document.getElementById('root'), { childList: true, subtree: true });
    attach();
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id) => { setOpen(false); scrollToSection(id); };

  return (
    <header className={open ? 'nav is-open' : 'nav'}>
      <button className="nav-brand" type="button" onClick={() => go('hero')} aria-label="Trini-Yaad, back to top">
        <img src="/images/logo-nav.webp" width="480" height="165" fetchPriority="high" decoding="async" alt="" />
      </button>
      <nav id="primary-nav" className="nav-links" aria-label="Main navigation">
        {navLinks.map((link) => (
          <button key={link.id} type="button" aria-current={active === link.id ? 'true' : undefined} onClick={() => go(link.id)}>{link.label}</button>
        ))}
      </nav>
      <div className="nav-end">
        <button className="btn btn-gold nav-tray" type="button" onClick={onOpenCart} aria-label={`Open your tray, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
          Tray <b key={cartCount}>{cartCount}</b>
        </button>
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
          <i /><i /><span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
