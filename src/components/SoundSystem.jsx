import { useCallback, useEffect, useRef, useState } from 'react';
import { dishById, money, peppers } from '../data/menu.js';
import { createRiddim } from '../utils/riddim.js';

const parts = ['Drums only.', 'In comes the bass.', 'Now the skank.', 'Full dub. Mind yourself.'];

const Cone = ({ x, y, r, kind }) => (
  <g className={`cone cone-${kind}`} style={{ transformOrigin: `${x}px ${y}px` }}>
    <circle cx={x} cy={y} r={r} className="cone-rim" />
    <circle cx={x} cy={y} r={r * 0.86} className="cone-paper" />
    <circle cx={x} cy={y} r={r * 0.64} className="cone-ring" />
    <circle cx={x} cy={y} r={r * 0.3} className="cone-cap" />
  </g>
);

const Horn = ({ x, y }) => (
  <g className="horn">
    <rect x={x} y={y} width="120" height="54" rx="6" className="cone-rim" />
    <path d={`M${x + 10} ${y + 8}h100l-26 19 26 19h-100l26-19z`} className="horn-mouth" />
  </g>
);

const Stack = ({ x, flip }) => (
  <g transform={`translate(${x} 0)`}>
    <rect y="0" width="300" height="92" className={flip ? 'box-red' : 'box-green'} />
    <Horn x={22} y={19} />
    <Horn x={158} y={19} />
    <rect y="98" width="300" height="180" className="box-gold" />
    <Cone x={80} y={188} r={60} kind="mid" />
    <Cone x={220} y={188} r={60} kind="mid" />
    <rect y="284" width="300" height="316" className={flip ? 'box-green' : 'box-red'} />
    <Cone x={150} y={442} r={136} kind="sub" />
  </g>
);

const SoundSystem = ({ cart }) => {
  const [heat, setHeat] = useState(1);
  const [playing, setPlaying] = useState(false);
  const section = useRef(null);
  const wall = useRef(null);
  const riddim = useRef(null);
  const doubles = dishById['dbl-vegan'];

  const stop = useCallback(() => {
    riddim.current?.stop();
    setPlaying(false);
  }, []);

  const toggle = () => {
    if (playing) { stop(); return; }
    riddim.current ??= createRiddim();
    if (!riddim.current) return;
    riddim.current.setHeat(heat);
    riddim.current.start();
    setPlaying(true);
  };

  const turn = (level) => {
    setHeat(level);
    riddim.current?.setHeat(level);
  };

  // The music belongs to this section: leaving it, or the tab, turns it off.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); });
    observer.observe(section.current);
    const onHide = () => { if (document.hidden) stop(); };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      riddim.current?.close();
      riddim.current = null;
    };
  }, [stop]);

  // Cones move with the real output level, not on a timer.
  useEffect(() => {
    if (!playing || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const node = wall.current;
    let frame = 0;
    let low = 0;
    let top = 0;
    const draw = () => {
      const [nextLow, nextTop] = riddim.current.levels();
      low = Math.max(nextLow, low * 0.86);
      top = Math.max(nextTop, top * 0.8);
      node.style.setProperty('--low', low.toFixed(3));
      node.style.setProperty('--top', Math.min(1, top * 1.6).toFixed(3));
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      node.style.removeProperty('--low');
      node.style.removeProperty('--top');
    };
  }, [playing]);

  return (
    <section className="sound" id="sound" ref={section} data-heat={heat} aria-labelledby="sound-title">
      <div className="sound-wall" ref={wall}>
        <svg viewBox="0 0 612 600" aria-hidden="true">
          <Stack x={0} />
          <Stack x={312} flip />
        </svg>
        <button type="button" className="sound-play" onClick={toggle} aria-pressed={playing}>
          <span className={playing ? 'ico-stop' : 'ico-play'} aria-hidden="true" />
          {playing ? 'Stop the music' : 'Play the riddim'}
        </button>
      </div>

      <div className="sound-desk">
        <h2 id="sound-title">Turn up the pepper</h2>
        <p>Every level brings in more of the band. Where you leave it is how hot we make your doubles.</p>

        <fieldset className="faders">
          <legend className="sr-only">Pepper level</legend>
          {peppers.map((name, level) => (
            <label key={name} className={level <= heat ? 'fader is-lit' : 'fader'} data-level={level} style={{ '--level': level }}>
              <input type="radio" name="heat" value={level} checked={heat === level} onChange={() => turn(level)} />
              <i aria-hidden="true" />
              <span>{level ? name.replace(' Pepper', '') : 'None'}<em className="sr-only"> ({name})</em></span>
            </label>
          ))}
        </fieldset>
        <p className="sound-now" aria-live="polite">{parts[heat]}</p>

        <button type="button" className="btn btn-gold" onClick={() => cart.bump(doubles.id, 1, { pepper: peppers[heat] })}>
          Add doubles, {peppers[heat].toLowerCase()} · {money(doubles.price)}
        </button>
      </div>
    </section>
  );
};

export default SoundSystem;
