import { scrollToSection } from '../utils/navigation.js';
import { site } from '../data/site.js';

const Footer = () => (
  <footer className="foot">
    <div className="stripes" aria-hidden="true"><i /><i /><i /></div>
    <div className="foot-row">
      <ul>
        <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
        <li><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></li>
        <li><a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">@{site.instagram}</a></li>
      </ul>
      <button type="button" onClick={() => scrollToSection('hero')}>Back to top</button>
    </div>
    <p className="foot-mark" aria-hidden="true">Trini-Yaad</p>
    <p className="foot-base">Trini-Yaad at {site.venue}, {site.street}, {site.area}, {site.country}</p>
  </footer>
);

export default Footer;
