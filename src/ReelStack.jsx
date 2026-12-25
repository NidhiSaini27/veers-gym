import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT, REELS } from './config';

const reels = REELS.map((url, index) => {
  const clean = url.split('?')[0].replace(/\/$/, '');
  const code = clean.split('/').filter(Boolean).pop();
  return { url: clean + '/', embed: `https://www.instagram.com/reel/${code}/embed/`, number: String(index + 1).padStart(2, '0') };
});

export default function ReelStack() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = reels.length;

  useEffect(() => {
    if (paused || total < 2) return undefined;
    const timer = window.setInterval(() => setActive(current => (current + 1) % total), 5200);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  return (
    <div className="reel-showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
    }}>
      <div className="reel-stack" aria-label="Three latest Veer's Gym Instagram reels">
        {reels.map((reel, index) => {
          let offset = (index - active + total) % total;
          if (offset > total / 2) offset -= total;
          return (
            <article className="reel-card" key={reel.url} style={{
              '--offset': offset,
              zIndex: 5 - Math.abs(offset),
              '--scale': 1 - Math.abs(offset) * 0.11,
              opacity: Math.abs(offset) > 1 ? 0 : 1,
              pointerEvents: Math.abs(offset) > 1 ? 'none' : 'auto'
            }}>
              <div className="reel-card-top"><span>VEER’S GYM / REEL {reel.number}</span><span>INSTAGRAM</span></div>
              <iframe
                title={`Veer's Gym Instagram reel ${reel.number}`}
                src={reel.embed}
                loading={Math.abs(offset) === 0 ? 'eager' : 'lazy'}
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a className="reel-open" href={reel.url} target="_blank" rel="noreferrer">Open reel <ArrowUpRight size={14}/></a>
            </article>
          );
        })}
      </div>
      <div className="reel-controls">
        <div className="reel-dots" aria-label="Choose a reel">
          {reels.map((reel, index) => <button key={reel.url} type="button" aria-label={`Show reel ${index + 1}`} aria-pressed={active === index} onClick={() => setActive(index)} />)}
        </div>
        <a href={`https://www.instagram.com/${CONTACT.official}/`} target="_blank" rel="noreferrer">@{CONTACT.official} <ArrowUpRight size={14}/></a>
      </div>
    </div>
  );
}
