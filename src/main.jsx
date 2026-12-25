import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Check, Dumbbell, CalendarDays, Clock3, ArrowRight, Camera } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import './styles.css';
import Send from './Send';
import { VIDEO, Dumbbell3D, Finder } from './Fx';
import ReelStack from './ReelStack';
import { Pic } from './Brand';
import { CONTACT, OWNER } from './config';
import { Ticker, Muscles, Timer, Enquiry } from './Features';

const P = {
  hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=90',
  gym: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1100&q=85',
  training: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1100&q=85',
  coach: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1100&q=85',
  studio: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1100&q=85'
};
const services = [
  { name: 'Single PT Session', desc: 'One personal training session built around your goal.', price: '₹199', tag: 'START HERE' },
  { name: 'Monthly PT Plan', desc: 'A month of personal training and progress checks.', price: '₹5,999', tag: 'BEST VALUE' }
];
function useMotionEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = [...document.querySelectorAll('[data-reveal]')];
    if (reduce || !('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach(n => observer.observe(n));
    return () => observer.disconnect();
  });
}
function Reveal({ children, className = '' }) { return <div data-reveal className={`reveal ${className}`}>{children}</div>; }
function Pop({ text }) { return <span className="pop" aria-label={text}>{[...text].map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</span>)}</span>; }

function Calendar({ plan }) {
  const [pick, setPick] = useState(plan || 'Single PT Session'), [dates, setDates] = useState([]), [time, setTime] = useState('10:00 AM');
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [name, setName] = useState(''), [email, setEmail] = useState('');
  useEffect(() => { if (plan) { setPick(plan); setDates([]); } }, [plan]);
  const need = 1, monthly = pick === 'Monthly PT Plan', y = month.getFullYear(), m = month.getMonth();
  const today = new Date(new Date().setHours(0, 0, 0, 0)), pad = new Date(y, m, 1).getDay(), count = new Date(y, m + 1, 0).getDate();
  const end = monthly && dates[0] ? new Date(dates[0] + 29 * 864e5) : null;
  const fmt = t => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const toggle = t => setDates(d => d.includes(t) ? d.filter(x => x !== t) : need === 1 ? [t] : d.length < need ? [...d, t].sort((a, b) => a - b) : d);
  return <div className="calendar">
    <div className="chips">{services.map(s => <button type="button" key={s.name} aria-pressed={s.name === pick} onClick={() => { setPick(s.name); setDates([]); }}>{s.name} {s.price}</button>)}</div>
    <p>{monthly ? 'Choose your start date.' : need > 1 ? `Choose 5 dates (${dates.length}/5).` : 'Choose your date.'}</p>
    <div className="arrows"><button aria-label="Previous month" disabled={month <= today} onClick={() => setMonth(new Date(y, m - 1, 1))}><ChevronLeft/></button><b>{month.toLocaleString('en-US', { month: 'long', year: 'numeric' })}</b><button aria-label="Next month" onClick={() => setMonth(new Date(y, m + 1, 1))}><ChevronRight/></button></div>
    <div className="weekdays">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <span key={d}>{d}</span>)}</div>
    <div className="days">{Array.from({ length: pad }, (_, i) => <span key={'e' + i}/>)}{Array.from({ length: count }, (_, i) => { const date = new Date(y, m, i + 1), t = +date; return <button key={t} disabled={date <= today || date.getDay() % 6 === 0} className={dates.includes(t) ? 'selected' : end && date > dates[0] && date <= end ? 'range' : ''} onClick={() => toggle(t)}>{i + 1}</button>; })}</div>
    <p className="times-label">Choose your time.</p><div className="times">{['8:00 AM','9:00 AM','10:00 AM','11:30 AM','1:00 PM','3:00 PM','4:30 PM','6:00 PM'].map(t => <button type="button" className={time === t ? 'time-active' : ''} key={t} onClick={() => setTime(t)}>{t}</button>)}</div>
    {dates.length === need ? <form className="details" onSubmit={e => e.preventDefault()}><label>Your name<input required value={name} onChange={e => setName(e.target.value)}/></label><label>Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)}/></label>
      <p>{pick}: {end ? `${fmt(dates[0])} to ${fmt(end)}` : dates.map(fmt).join(', ')} at {time}</p>
      <Send subject="Session booking request" lines={[`Name: ${name}`, `Email: ${email}`, `Plan: ${pick}`, `${monthly ? 'Start date' : 'Dates'}: ${dates.map(fmt).join(', ')}`, `Time: ${time}`]}/></form> : <p>Pick {need > 1 ? 'all 5 dates' : 'a date'} to continue.</p>}
  </div>;
}
function Gallery() { return <ReelStack/>; }
function Coaches() { return <section className="coaches"><h2>Meet the <em>owner.</em></h2><div className="owner"><Pic src="/owner.png" fallback="/logo.png" alt={OWNER.name}/><div><h3>{OWNER.name}</h3><p>{OWNER.story}</p><a className="btn lime" href={`https://instagram.com/${CONTACT.instagram}`} target="_blank" rel="noreferrer">@{CONTACT.instagram}</a></div></div></section>; }
function Home() {
  const heroRef = useRef(null);
  useEffect(() => {
    const el = heroRef.current; if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 760) return;
    const onMove = e => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5; el.style.setProperty('--mx', `${x * 12}px`); el.style.setProperty('--my', `${y * 10}px`); };
    el.addEventListener('pointermove', onMove); return () => el.removeEventListener('pointermove', onMove);
  }, []);
  return <><section id="trainer" ref={heroRef} className="hero cinematic-hero"><video className="hero-video" poster={P.hero} autoPlay muted loop playsInline><source src={VIDEO.replace('-720','-1080')} type="video/mp4"/><source src={VIDEO} type="video/mp4"/></video><div className="hero-inner"><a className="badge" href={`https://instagram.com/${CONTACT.official}`} target="_blank" rel="noreferrer"><span className="orbit"><Pic src="/logo.png" alt="Veer’s Gym logo"/></span>@{CONTACT.official}</a><h1><Pop text="Build a"/><br/><Pop text="stronger you."/></h1><p className="hero-desc">Personal training designed around your goals, lifestyle, and pace.</p><div className="hero-actions"><Link to="/book" className="btn lime magnetic">Book now <ArrowUpRight size={15}/></Link></div></div><Dumbbell3D/></section>
    <Ticker text="No excuses • No limits • No shortcuts"/><main className="content"><section className="section" id="book"><Reveal><h2>Book a <em>session.</em></h2><p className="intro">Make time for yourself. Choose a day that works, and let's get moving.</p><Calendar/></Reveal></section>
      <section className="section gallery-section" id="gallery"><Reveal><div className="title-row"><div><h2>Progress looks<br/><em>different on everyone.</em></h2><p className="intro">A look at the space, the process, and the people behind the work.</p></div></div><Gallery/></Reveal></section>
      <section className="section services-section" id="services"><Reveal><div className="title-row"><div><h2>Find your <em>fit.</em></h2><p className="intro">No one-size-fits-all. Thoughtful coaching and a plan you can stick to.</p></div><Link className="text-link" to="/book">ALL SESSIONS <ArrowUpRight size={15}/></Link></div><Finder/><div className="service-grid">{services.map((s, i) => <Link to={`/book?plan=${encodeURIComponent(s.name)}`} className={`service ${i === 1 ? 'featured' : ''}`} key={s.name}><div className="service-top"><span>0{i + 1}</span><small>{s.tag}</small></div><div className="service-icon"><Dumbbell size={20}/></div><h3>{s.name}</h3><p>{s.desc}</p><div className="price"><div><small>PACKAGE</small><strong>{s.price}</strong></div><span className="circle"><ArrowUpRight/></span></div></Link>)}</div></Reveal></section>
      <div className="duo-col"><Muscles/><Timer/></div><Ticker reverse text="Train harder • Move stronger • Live better"/><section className="contact-band"><h2>Let’s make <em>it happen.</em></h2><Link className="btn lime big" to="/contact">Let’s talk</Link></section>
    </main></>;
}
function BookPage() {
  const [params] = useSearchParams(); const selected = params.get('plan');
  return <main className="inner"><h1 className="inner-title">Your time.<br/><em>Your stronger self.</em></h1><p className="intro">Pick a date and time that works for you. We'll take it from there.</p>{selected && <div className="selected-plan"><span>SELECTED PLAN</span><strong>{selected}</strong><span>{services.find(s => s.name === selected)?.price || ''}</span></div>}<Calendar plan={selected}/><div className="booking-note"><CalendarDays/><p>Not sure which session to choose? Start with a single session and we'll build a plan from there.</p></div></main>;
}
function Info() {
  return <section className="info"><h2>Good to <em>know.</em></h2><div className="info-grid">
    <div><h3>Where</h3><p>Veer’s Gym, Sagarpur, New Delhi</p></div>
    <div><h3>Booking slots</h3><p>Monday to Friday<br/>8:00 AM to 6:00 PM start times</p></div>
    <div><h3>Plans</h3><p>{services.map(s => <span key={s.name}>{s.name}: {s.price}<br/></span>)}</p></div>
    <div><h3>What you can train</h3><p>Chest, back, shoulders, arms, core and legs, with strength, cardio, HIIT and core timers.</p></div>
    <div><h3>WhatsApp</h3><p><a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer">+91 83688 84710</a></p></div>
    <div><h3>Instagram</h3><p><a href={`https://instagram.com/${CONTACT.official}`} target="_blank" rel="noreferrer">@{CONTACT.official}</a></p></div>
  </div></section>;
}
function About() {
  return <main className="inner about-page"><h1 className="inner-title">Stronger is a<br/><em>way of showing up.</em></h1><Coaches/><Info/><div className="values">{[['01','PERSONAL','Your goals lead the plan.'],['02','PRACTICAL','Progress that works in real life.'],['03','CONSISTENT','Small steps make lasting change.']].map(v => <div key={v[0]} data-reveal><span>{v[0]}</span><h3>{v[1]}</h3><p>{v[2]}</p></div>)}</div><div className="about-cta"><h2>Ready to start <em>strong?</em></h2><Link className="btn lime" to="/book">Let's Talk <ArrowUpRight/></Link></div></main>;
}
function App() {
  const loc = useLocation(); useMotionEffects();
  useEffect(() => { if (loc.hash) requestAnimationFrame(() => document.querySelector(loc.hash)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })); else window.scrollTo(0, 0); }, [loc.key]);
  return <div id="top"><div className="progress"/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/book" element={<BookPage/>}/><Route path="/contact" element={<main className="inner talk"><Enquiry/></main>}/><Route path="/about" element={<About/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></div>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
