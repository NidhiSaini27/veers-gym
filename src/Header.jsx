import { Logo } from './Brand';
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Dumbbell, Menu, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
    <Link className="brand" to="/" aria-label="Veer’s Gym home"><Logo/></Link>
    <button className="hamb" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'links open' : 'links'}>
      <Link to="/#book">BOOK A SESSION</Link><Link to="/#gallery">GALLERY</Link><Link to="/#services">PLANS</Link><Link to="/about">ABOUT</Link>
      <Link className="nav-cta magnetic" to="/contact">LET'S TALK <ArrowUpRight size={14}/></Link>
    </nav>
  </header>;
}
