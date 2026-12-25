import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, MessageCircle, ArrowUp } from 'lucide-react';
import { CONTACT } from './config';
import { Logo } from './Brand';
export default function Footer() {
  return <footer className="footer site-footer"><div className="footer-main"><Link className="brand" to="/"><Logo/></Link><p>Sagarpur, New Delhi</p><div className="footer-socials">
    <a href={`https://instagram.com/${CONTACT.official}`} target="_blank" rel="noreferrer" aria-label={`@${CONTACT.official}`}><Camera/></a>
    <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a><a href="#top" aria-label="Back to top"><ArrowUp/></a></div></div>
    <div className="footer-bottom"><small>© {new Date().getFullYear()} VEER’S GYM</small><small>Made by Nidhi and Ravi</small></div></footer>;
}
