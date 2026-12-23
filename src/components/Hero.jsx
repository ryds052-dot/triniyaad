import Photo from './Photo.jsx';
import { useOpenStatus } from '../hooks/useOpenStatus.js';
import { dishById, money } from '../data/menu.js';
import { site } from '../data/site.js';
import { scrollToSection } from '../utils/navigation.js';

const Hero = ({ cart }) => {
  const { open, text } = useOpenStatus();
  const doubles = dishById['dbl-vegan'];
  const qty = cart.lines[doubles.id]?.qty || 0;

  return (
    <section className="hero" id="hero">
      <div className="hero-copy">
        <p className="hero-status"><i className={open ? 'dot is-open' : 'dot'} aria-hidden="true" />{text || site.street}</p>
        <h1 aria-label="Hot doubles. Heavy bass.">
          <span aria-hidden="true"><b>Hot</b></span>
          <span aria-hidden="true"><b className="t-gold">doubles.</b></span>
          <span aria-hidden="true"><b>Heavy</b></span>
          <span aria-hidden="true"><b className="t-gold">bass.</b></span>
        </h1>
        <p className="hero-sub">Trinidadian street food, made to order in the Dubwise Cafe courtyard, {site.area}.</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-gold" onClick={() => scrollToSection('menu')}>Order from the menu</button>
          <a className="btn btn-line" href={`tel:${site.phone}`}>Call the kitchen</a>
        </div>
      </div>

      <figure className="hero-photo">
        <Photo name="doubles-apple-j" priority sizes="(max-width: 860px) 100vw, 46vw" alt="Two open doubles piled with channa, tamarind and cucumber beside a bottle of Solo Apple J on a courtyard table" />
        <figcaption className="hero-tag">
          <span><b>{doubles.name}</b><small>{money(doubles.price)} JMD</small></span>
          <button type="button" className="btn btn-ink" onClick={() => cart.bump(doubles.id, 1)}>
            {qty ? `${qty} in tray` : 'Add to tray'} <span aria-hidden="true">+</span>
          </button>
        </figcaption>
      </figure>
      <div className="stripes" aria-hidden="true"><i /><i /><i /></div>
    </section>
  );
};

export default Hero;
