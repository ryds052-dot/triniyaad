import Photo from './Photo.jsx';
import { useOpenStatus } from '../hooks/useOpenStatus.js';
import { dayNames, hours, site } from '../data/site.js';

const toLabel = (mins) => {
  const h = Math.floor(mins / 60);
  const suffix = h >= 12 ? 'pm' : 'am';
  return `${h % 12 === 0 ? 12 : h % 12}${mins % 60 ? `:${String(mins % 60).padStart(2, '0')}` : ''}${suffix}`;
};

const today = () => dayNames.indexOf(new Intl.DateTimeFormat('en-US', { timeZone: site.tz, weekday: 'long' }).format(new Date()));

const VisitUs = () => {
  const { open, text } = useOpenStatus();
  const now = today();
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      <div className="visit-photo"><Photo name="courtyard" alt="The red, gold and green Trini-Yaad stall under string lights in the Dubwise Cafe courtyard" sizes="(max-width: 860px) 100vw, 55vw" /></div>
      <div className="visit-body">
        <h2 id="visit-title">82 Lady Musgrave Road</h2>
        <p className="visit-where">Dubwise Cafe, behind Kaya. {site.area}, {site.country}.</p>
        <a className="btn btn-ink" href={`https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`} target="_blank" rel="noopener noreferrer">Get directions</a>

        <h3>Hours <span><i className={open ? 'dot is-open' : 'dot'} aria-hidden="true" />{text}</span></h3>
        <dl className="visit-hours">
          {[1, 2, 3, 4, 5, 6, 0].map((day) => {
            const entry = hours.find((row) => row.day === day);
            return (
              <div key={day} className={day === now ? 'is-today' : undefined}>
                <dt>{dayNames[day]}{day === now && <span className="sr-only"> (today)</span>}</dt>
                <dd>{entry ? `${toLabel(entry.open)} to ${toLabel(entry.close)}` : 'Closed'}</dd>
              </div>
            );
          })}
        </dl>

        <h3>Delivery</h3>
        <p>{site.delivery.areas.join(', ')}. Minimum {site.delivery.minimum.toLocaleString('en-US')} JMD. {site.delivery.note} Also on <a href="https://www.7krave.com/" target="_blank" rel="noopener noreferrer">7Krave</a> and <a href="https://www.google.com/search?q=QuickCart+Jamaica+delivery" target="_blank" rel="noopener noreferrer">QuickCart</a>.</p>
      </div>
    </section>
  );
};

export default VisitUs;
