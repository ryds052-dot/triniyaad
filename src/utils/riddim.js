/* A one-drop riddim, synthesised in the browser: nothing to download, nothing to license.
   `heat` is the pepper level (0 to 3) and each step brings in another part of the band:
   0 drums, 1 bass, 2 the skank, 3 dub echo and a harder bass. */
const BPM = 74;
const STEP = 60 / BPM / 4; // sixteenths
const LOOP = 32; // two bars
const LOOKAHEAD = 0.12;

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// step: [midi note, length in steps]
const BASS = { 0: [33, 3], 4: [33, 1.6], 6: [36, 1.6], 8: [40, 3], 12: [38, 1.6], 14: [36, 1.6], 16: [31, 3], 20: [31, 1.6], 22: [35, 1.6], 24: [38, 3], 28: [35, 1.6], 30: [32, 1.6] };
const CHORDS = [[57, 60, 64], [55, 59, 62]];

export const createRiddim = () => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return null;
  const ctx = new Audio();

  const master = ctx.createGain();
  master.gain.value = 0;
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -14;
  glue.ratio.value = 4;
  master.connect(glue).connect(ctx.destination);

  const low = ctx.createGain();
  const top = ctx.createGain();
  low.connect(master);
  top.connect(master);
  const lowMeter = ctx.createAnalyser();
  const topMeter = ctx.createAnalyser();
  lowMeter.fftSize = 1024;
  topMeter.fftSize = 512;
  low.connect(lowMeter);
  top.connect(topMeter);

  // dub echo: dotted eighth, darker on every repeat
  const send = ctx.createGain();
  const delay = ctx.createDelay(2);
  const tone = ctx.createBiquadFilter();
  const feedback = ctx.createGain();
  send.gain.value = 0;
  delay.delayTime.value = STEP * 3;
  tone.type = 'lowpass';
  tone.frequency.value = 1500;
  feedback.gain.value = 0.55;
  send.connect(delay).connect(tone).connect(feedback).connect(delay);
  tone.connect(top);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i += 1) samples[i] = Math.random() * 2 - 1;

  let heat = 0;
  let step = 0;
  let next = 0;
  let timer = 0;

  const envelope = (at, peak, length, attack = 0.004) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    return gain;
  };

  const kick = (at) => {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(130, at);
    osc.frequency.exponentialRampToValueAtTime(44, at + 0.12);
    osc.connect(envelope(at, 0.95, 0.38)).connect(low);
    osc.start(at);
    osc.stop(at + 0.4);
  };

  const hit = (at, { type, frequency, peak, length, echo }) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    const gain = envelope(at, peak, length, 0.001);
    source.connect(filter).connect(gain).connect(top);
    if (echo) gain.connect(send);
    source.start(at);
    source.stop(at + length);
  };

  const bass = (at, midi, length) => {
    const seconds = length * STEP;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = heat === 3 ? 620 : 320;
    const gain = envelope(at, heat === 3 ? 0.85 : 0.65, seconds, 0.012);
    [['sine', 1], ['triangle', 0.5]].forEach(([type, level]) => {
      const osc = ctx.createOscillator();
      const mix = ctx.createGain();
      osc.type = type;
      osc.frequency.value = hz(midi);
      mix.gain.value = level;
      osc.connect(mix).connect(filter);
      osc.start(at);
      osc.stop(at + seconds);
    });
    filter.connect(gain).connect(low);
  };

  const skank = (at, chord) => {
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.6;
    const gain = envelope(at, 0.2, 0.13);
    chord.forEach((midi) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = hz(midi + 12);
      osc.connect(filter);
      osc.start(at);
      osc.stop(at + 0.15);
    });
    filter.connect(gain).connect(top);
    gain.connect(send);
  };

  const play = (at) => {
    const inBar = step % 16;
    if (inBar === 8) {
      kick(at);
      hit(at, { type: 'bandpass', frequency: 1900, peak: 0.55, length: 0.11, echo: true });
    }
    if (inBar % 2 === 0) hit(at, { type: 'highpass', frequency: 7500, peak: inBar % 4 === 2 ? 0.16 : 0.08, length: inBar === 14 ? 0.18 : 0.05 });
    if (heat >= 1 && BASS[step]) bass(at, ...BASS[step]);
    if (heat >= 2 && (inBar === 4 || inBar === 12)) skank(at, CHORDS[step < 16 ? 0 : 1]);
    if (heat >= 3 && step === 30) hit(at, { type: 'bandpass', frequency: 900, peak: 0.5, length: 0.2, echo: true });
  };

  const schedule = () => {
    while (next < ctx.currentTime + LOOKAHEAD) {
      // a little swing on the off sixteenths
      play(next + (step % 4 === 2 ? STEP * 0.18 : 0));
      next += STEP;
      step = (step + 1) % LOOP;
    }
  };

  const wave = new Uint8Array(1024);
  const level = (meter) => {
    const view = wave.subarray(0, meter.fftSize);
    meter.getByteTimeDomainData(view);
    let peak = 0;
    for (const value of view) peak = Math.max(peak, Math.abs(value - 128));
    return peak / 128;
  };

  const setHeat = (value) => {
    heat = value;
    send.gain.setTargetAtTime(value === 3 ? 0.6 : 0, ctx.currentTime, 0.05);
  };

  return {
    setHeat,
    levels: () => [level(lowMeter), level(topMeter)],
    async start() {
      await ctx.resume();
      clearInterval(timer);
      step = 0;
      next = ctx.currentTime + 0.06;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.02);
      schedule();
      timer = setInterval(schedule, 40);
    },
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.06);
    },
    close() {
      clearInterval(timer);
      ctx.close();
    },
  };
};
