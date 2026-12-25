import React, { useEffect, useState } from 'react';
import Send from './Send';
import Exercise3D from './Exercise3D';

export const Ticker = ({ text, reverse }) => <div className={`ticker ${reverse ? 'rev' : ''}`} aria-label={text}><div aria-hidden="true">{[0, 1].map(i => <span key={i}>{`${text} • `.repeat(3)}</span>)}</div></div>;

// Sample exercise values: edit freely.
const MUSCLES = {
  Chest: ['Push-up', 'Lower with control, then press the floor away.', 'Beginner', '3 × 10'],
  Back: ['Dumbbell row', 'Pull your elbow toward your hip with a flat back.', 'Beginner', '3 × 12'],
  Shoulders: ['Overhead press', 'Brace your core and press straight up.', 'Intermediate', '3 × 8'],
  Arms: ['Biceps curl', 'Keep elbows close and avoid swinging.', 'Beginner', '3 × 12'],
  Core: ['Plank', 'Hold a straight line from head to heels.', 'Beginner', '3 × 30 sec'],
  Legs: ['Goblet squat', 'Sit between your hips, chest tall.', 'Beginner', '3 × 12']
};
export function Muscles() {
  const [m, setM] = useState('Chest'), [play, setPlay] = useState(0); const [name, how, level, sets] = MUSCLES[m];
  return <section className="section"><h2>Pick a muscle. <em>Train it.</em></h2>
    <div className="chips">{Object.keys(MUSCLES).map(k => <button key={k} aria-pressed={k === m} onClick={() => { setM(k); setPlay(p => p + 1); }}>{k}</button>)}</div>
    <div className="move"><button type="button" className="panel" onClick={() => setPlay(p => p + 1)} title="Replay the move"><h3>{name}</h3><p>{how}</p><strong>{level} · {sets}</strong></button><Exercise3D muscle={m} play={play}/></div></section>;
}

const MODES = { Strength: [45, 60], Cardio: [60, 30], HIIT: [30, 15], Core: [40, 20] };
export function Timer() {
  const [mode, setMode] = useState('HIIT'), [rest, setRest] = useState(false), [left, setLeft] = useState(30), [run, setRun] = useState(false), [reps, setReps] = useState(0), [rounds, setRounds] = useState(0);
  const total = MODES[mode][rest ? 1 : 0];
  useEffect(() => { if (!run) return; const end = Date.now() + left * 1000; const t = setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 200); return () => clearInterval(t); }, [run, rest]);
  useEffect(() => { if (left) return; if (!rest) setRounds(r => r + 1); setRest(!rest); setLeft(MODES[mode][rest ? 0 : 1]); }, [left]);
  const reset = (k = mode) => { setMode(k); setRun(false); setRest(false); setLeft(MODES[k][0]); setReps(0); setRounds(0); };
  return <section className="section timer"><h2>Workout <em>timer.</em></h2>
    <div className="chips">{Object.keys(MODES).map(k => <button key={k} aria-pressed={k === mode} onClick={() => reset(k)}>{k}</button>)}</div>
    <div className="ring" style={{ '--p': `${(1 - left / total) * 360}deg` }}><div><strong>{left}</strong><span>{rest ? 'Rest' : 'Work'} · round {rounds + 1}</span></div></div>
    <div className="chips"><button onClick={() => setRun(!run)}>{run ? 'Pause' : 'Start'}</button><button onClick={() => reset()}>Reset</button><button onClick={() => setReps(reps + 1)}>Reps: {reps} (+1)</button></div></section>;
}

const FAQS = [
  ['Is Veer’s Gym beginner-friendly?', 'Absolutely. You can start at your own pace. The coach can help you learn the movements and build a routine that suits your current fitness level.'],
  ['What should I bring for my first session?', 'Bring comfortable workout clothes, training shoes, a water bottle and a little energy. The team can guide you through the rest.'],
  ['How long is a personal training session?', 'Session timing can be discussed with the coach when your enquiry is received, so the plan fits your goals and availability.'],
  ['Can I ask for a workout plan?', 'Yes. Share your goal in the enquiry form and the team can discuss a practical training approach with you.'],
  ['How do I book?', 'Choose a plan and a suitable date on the booking page, or send your details through WhatsApp from this page.']
];

export function Enquiry() {
  const [name, setName] = useState(''), [phone, setPhone] = useState(''), [goal, setGoal] = useState('Build muscle'), [question, setQuestion] = useState('');
  const goals = ['Build muscle', 'Lose weight', 'Get stronger', 'Improve fitness', 'Just getting started'];
  return <section className="section enquiry-section" id="contact">
    <div className="enquiry-heading"><span className="enquiry-kicker">YOUR NEXT REP STARTS HERE</span><h2>Ask us <em>anything.</em></h2><p>Tell us what you’re working towards. We’ll help you figure out the next step.</p></div>
    <div className="enquiry-layout">
      <form className="details enquiry-form" onSubmit={e => e.preventDefault()}>
        <div className="enquiry-step"><span>01</span><div><b>First, the basics.</b><small>How can the team reach you?</small></div></div>
        <label>Your name<input required placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Phone number<input required type="tel" inputMode="tel" pattern="[0-9+ \\-]{8,16}" placeholder="+91 00000 00000" value={phone} onChange={e => setPhone(e.target.value)} /></label>
        <div className="enquiry-step"><span>02</span><div><b>What’s your goal?</b><small>Choose what matters most right now.</small></div></div>
        <div className="goal-options">{goals.map(item => <button type="button" key={item} aria-pressed={goal === item} onClick={() => setGoal(item)}>{item}</button>)}</div>
        <label>Anything you want to ask? <textarea rows="3" placeholder="Tell us a little more (optional)" value={question} onChange={e => setQuestion(e.target.value)} /></label>
        <Send subject="Veer’s Gym enquiry" lines={[`Name: ${name}`, `Phone: ${phone}`, `Fitness goal: ${goal}`, `Question: ${question || 'Not specified'}`]} />
      </form>
      <aside className="enquiry-side">
        <div className="enquiry-promise"><span>THE VEER’S WAY</span><strong>Show up.<br/><em>Get stronger.</em><br/>Repeat.</strong><p>Real effort. Personal guidance. Progress you can feel.</p><a href="https://www.instagram.com/veersgymofficial/" target="_blank" rel="noreferrer">@veersgymofficial ↗</a></div>
        <div className="faq-block"><span className="enquiry-kicker">GOOD TO KNOW</span><h3>Quick <em>answers.</em></h3><div className="faq-list">{FAQS.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div>
      </aside>
    </div>
  </section>;
}
