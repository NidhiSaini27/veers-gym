import React, { useState } from 'react';
import { CONTACT } from './config';

export default function Send({ subject, lines }) {
  const [status, setStatus] = useState('');
  const text = [subject, ...lines].join('\n');
  const valid = e => e.currentTarget.closest('form').reportValidity();
  function insta(e) {
    if (!valid(e)) return;
    Promise.resolve(navigator.clipboard?.writeText(text)).then(
      () => setStatus('Message copied. Paste it in the Instagram chat and press send.'),
      () => setStatus(`Copy this into the chat: ${text}`)
    );
    window.open(`https://ig.me/m/${CONTACT.instagram}`, '_blank', 'noopener');
  }
  return <div className="send">
    <a className="btn lime" target="_blank" rel="noreferrer" href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`} onClick={e => { if (!valid(e)) e.preventDefault(); }}>Send on WhatsApp</a>
    <button type="button" className="btn lime" onClick={insta}>Send on Instagram</button>
    <p role="status">{status}</p>
  </div>;
}
