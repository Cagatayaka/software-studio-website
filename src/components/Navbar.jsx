import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import BRAND from '../config/brand';

export function Logo({ onClick }) {
  const name = BRAND.studioName;
  return <a className="logo" href="#top" onClick={onClick} aria-label={name}>
    <img src="/favicon.svg" alt="" width="37" height="37" />
    <span>{name.split('Software')[0]}<b>Software</b></span>
  </a>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('#top');
  const toggle = useRef(null);
  const close = () => setOpen(false);
  useEffect(() => {
    const items = BRAND.navigation.map(([, href]) => document.querySelector(href));
    function mark() {
      const last = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
      const section = last ? items.at(-1) : items.filter(el => el.getBoundingClientRect().top < 110).at(-1);
      setCurrent('#' + (section?.id || 'top'));
    }
    mark();
    window.addEventListener('scroll', mark, { passive: true });
    return () => window.removeEventListener('scroll', mark);
  }, []);

  return <header className="site-nav" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  }} onKeyDown={event => {
    if (event.key === 'Escape' && open) { close(); toggle.current.focus(); }
  }}>
    <div className="wrap flex items-center justify-between">
      <Logo onClick={close} />
      <a className="mobile-chat" href={BRAND.contact.at(-1).href} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile iletişim">
      <MessageCircle />
    </a>
      <button ref={toggle} className="menu" aria-expanded={open} aria-controls="navigation"
        aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'links opened' : 'links'} id="navigation" aria-label="Ana menü">
        {BRAND.navigation.map(([label, href]) =>
          <a key={href} href={href} onClick={close} aria-current={current === href ? 'location' : undefined}>{label}</a>)}
      </nav>
      <a className="btn blue nav-contact" href="#fikrini-paylas" onClick={close}>İletişime Geç <ArrowUpRight size={17} /></a>
    </div>
  </header>;
}
