import { useState } from 'react';
import { sessions } from '../data/events.js';

const CourtyardVibe = () => {
  const [active, setActive] = useState(sessions.find((entry) => entry.featured) || sessions[0]);
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState('maxresdefault');

  const pick = (session) => { setActive(session); setPlaying(true); setPoster('maxresdefault'); };

  return (
    <section id="courtyard" className="yard" aria-labelledby="yard-title">
      <div className="yard-head">
        <h2 id="yard-title">Then the speakers come on.</h2>
        <p>Trini-Yaad cooks inside the Dubwise Cafe courtyard, tucked behind Kaya: wooden speaker stacks, string lights, vinyl selectors, and some of Jamaica’s heaviest voices after dark.</p>
      </div>

      <div className="yard-stage">
        <div className="screen">
          {playing ? (
            <iframe
              key={active.id}
              src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={`${active.artist}: ${active.title}`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button type="button" className="screen-poster" onClick={() => setPlaying(true)} aria-label={`Play ${active.artist}, ${active.title}`}>
              {poster && (
                <img
                  src={`https://i.ytimg.com/vi/${active.id}/${poster}.jpg`}
                  width="1280" height="720" loading="lazy" decoding="async" alt=""
                  onError={() => setPoster(poster === 'maxresdefault' ? 'hqdefault' : '')}
                />
              )}
              <span className="screen-copy"><b>{active.artist}</b><small>{active.title}</small></span>
              <span className="screen-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
            </button>
          )}
        </div>
        <ul className="sessions" aria-label="Sessions recorded at Dubwise">
          {sessions.map((session) => (
            <li key={session.id}>
              <button type="button" aria-pressed={session.id === active.id} onClick={() => pick(session)}>
                <b>{session.artist}</b><span>{session.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CourtyardVibe;
