import { CONTACT } from '../data/contact.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__monogram">JL</span>
          <span className="footer__brand-text">
            <strong>{CONTACT.name}</strong>
            <small>{CONTACT.role}</small>
          </span>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} · Portafolio profesional</p>
      </div>
    </footer>
  )
}
