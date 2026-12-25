import React, { useState } from 'react';
import { CONTACT, REELS } from './config';

export function Pic({ src, fallback, alt }) {
  const [s, set] = useState(src);
  return <img src={s} alt={alt} onError={() => fallback && set(fallback)} />;
}
export function Logo() {
  const [bad, set] = useState(false);
  return <>{!bad && <img className="logo" src="/logo.png" alt="" onError={() => set(true)} />}<b>VEER’S GYM</b></>;
}
export function Reels() {
  return <section className="section reels"><h2>Gym <em>reels.</em></h2>
    <div className="reel-row">{REELS.map(u => <iframe key={u} title="Veer’s Gym reel" loading="lazy" allowFullScreen src={u.split('?')[0].replace(/\/?$/, '/embed')} />)}</div>
    <a className="btn lime" href={`https://instagram.com/${CONTACT.official}/reels/`} target="_blank" rel="noreferrer">Watch reels on @{CONTACT.official}</a></section>;
}
