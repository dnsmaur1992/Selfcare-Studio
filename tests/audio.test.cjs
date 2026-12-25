// Audio routing regression tests; external music behaviour still needs a real iPhone.
// Run: node tests/audio.test.cjs index.html
const fs = require('fs');
const file = process.argv[2] || 'index.html';
const harness = fs.readFileSync(require('path').join(__dirname, 'logik.test.cjs'), 'utf8').split('let fails')[0].replace('global.document =', 'global.audioEvents = {}; global.document =').replace('getElementById: () => el(), addEventListener() {}', 'getElementById: () => el(), addEventListener(k, f) { (global.audioEvents[k] ||= []).push(f); }');
const checks = String.raw`
(async () => {
  const assert = require('node:assert/strict');
  render = () => {}; renderSheet = () => {}; flash = () => {}; toast = () => {};
  const output = [], modes = [], web = [], created = [];
  navigator.audioSession = { type: 'auto' };
  global.Audio = class {
    constructor(src) { this.src = src; this.currentTime = 0; created.push(navigator.audioSession.type); }
    setAttribute() {}
    play() { output.push({ type: navigator.audioSession.type, muted: !!this.muted }); return Promise.resolve(); }
    pause() {}
  };
  global.URL = Object.assign(global.URL || {}, { createObjectURL: () => 'blob:x' }); global.Blob = class {};
  global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  global.speechSynthesis = window.speechSynthesis = { cancel() {}, speak(u) { modes.push({ type: navigator.audioSession.type, text: u.text }); } };
  const contextModes = [];
  window.AudioContext = class {
    constructor() { contextModes.push(navigator.audioSession.type); this.state = 'running'; this.currentTime = 0; this.destination = {}; this.sampleRate = 22050; }
    resume() { this.state = 'running'; return Promise.resolve(); }
    close() { this.state = 'closed'; }
    createBuffer(ch, n, rate) { const d = new Float32Array(n); return { duration: n / rate, getChannelData: () => d }; }
    createBufferSource() { const me = this; return { connect() {}, start() { web.push({ type: navigator.audioSession.type, buf: this.buffer }); }, stop() {} }; }
    createOscillator() { return { frequency: {}, connect() {}, start() { web.push({ type: navigator.audioSession.type, osc: true }); }, stop() {} }; }
    createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    decodeAudioData(ab, ok) { const b = { duration: 0.4, clip: new TextDecoder().decode(ab) }; ok && ok(b); return Promise.resolve(b); }
  };
  const tick = () => new Promise((r) => setImmediate(r));
  S = defaults(); S.voice = false;
  /* Musik-Modus (Standard): nur Web Audio unter „ambient“, kein <audio>-Element */
  unlockAudio();
  assert.equal(navigator.audioSession.type, 'ambient');
  assert.equal(modes.length, 0, 'Disabled speech must not prime speech synthesis');
  for (const k of Object.keys(SOUNDS).filter(k => k !== 'aus').concat(['beep', 'low', 'tick', 'goal'])) {
    navigator.audioSession.type = 'auto'; const n = web.length; playSnd(k, 660); await tick();
    assert.equal(web.length, n + 1, 'Signal ' + k + ' plays from Web Audio');
    assert.equal(web.at(-1).type, 'ambient', 'Every signal restores mixing before play');
  }
  assert.equal(created.length + output.length, 0, 'Music mode never creates or plays an <audio> element');
  assert(contextModes.every(m => m === 'ambient'), 'WebAudio is created after routing');
  /* iPhone-Stimme hält Musik an: im Musik-Modus nicht, ohne schon */
  S.voice = true; S.mixMusic = true; const spoke = modes.length; say('Pause vorbei');
  assert.equal(modes.length, spoke, 'With music mixing on, speech must not take the iPhone audio session');
  /* Eingebaute Stimme: Bausteine aus dem Paket über Web Audio, auch im Musik-Modus */
  const enc = (t) => new TextEncoder().encode(t);
  const parts = ['weiter', 'satz 2', 'gleich', 'beinpresse'];
  let off = 0; const idx = {}; const chunks = parts.map((p) => { const b = enc(p); idx[p] = [off, b.length]; off += b.length; return b; });
  const bin = new Uint8Array(off); let o = 0; chunks.forEach((b) => { bin.set(b, o); o += b.length; });
  VPACK['de-f'] = { idx, bin: bin.buffer, dec: new Map() };
  assert(voiceCovers('Weiter: Satz 2') && !voiceCovers('Weiter: Satz 3'), 'Coverage is checked per part');
  let n0 = web.length; say('Weiter: Satz 2'); await tick(); await tick();
  assert.deepEqual(web.slice(n0).map((w) => w.buf && w.buf.clip), ['weiter', 'satz 2'], 'Recorded parts play in order');
  assert.equal(modes.length, spoke, 'Recorded voice never uses speech synthesis');
  n0 = web.length; say('Gleich: Meine Übung'); await tick(); await tick(); await tick();
  assert.deepEqual(web.slice(n0).map((w) => w.buf && w.buf.clip), ['gleich'], 'iPhone music mode: only the recorded leading part');
  assert.equal(modes.length, spoke, 'iPhone music mode: missing part does not fall back to speech');
  S.mixMusic = false; resetAudioCtx(); say('Gleich: Meine Übung'); assert.equal(modes.at(-1).text, 'Gleich: Meine Übung', 'Without mixing, a missing part falls back to speech');
  n0 = web.length; say('Weiter: Satz 2'); await tick(); await tick();
  assert.equal(web.length, n0 + 2, 'Without mixing the recorded voice is still used when complete');
  delete VPACK['de-f'];
  S.mixMusic = true; applyAudioMode();
  U.psec = 'ton';
  assert(vProf().includes('aria-label="Musik weiterlaufen lassen"'), 'Profile shows the music switch');
  assert(vProf().includes('data-a="callvoice"') && vProf().includes('data-a="voicetest"'), 'Profile offers voice choice and a test');
  const button = { dataset: { a: 'audiomode' }, closest() { return this; } };
  const clickMode = () => { for (const f of global.audioEvents.click || []) f({ target: button }); };
  clickMode(); assert.equal(S.mixMusic, false); assert.equal(navigator.audioSession.type, 'auto');
  /* Ohne Musik-Modus: <audio>-Töne wie bisher */
  gong(); assert.equal(output.at(-1).type, 'auto', 'Interrupt mode plays the <audio> gong');
  clickMode(); assert.equal(S.mixMusic, true); assert.equal(navigator.audioSession.type, 'ambient');
  const c0 = output.length; gong(); await tick(); assert.equal(output.length, c0, 'Back in music mode: no <audio> again');
  S.mixMusic = true; navigator.audioSession.type = 'auto'; unlockAudio();
  assert.equal(navigator.audioSession.type, 'ambient', 'Already unlocked audio must still reapply routing');
  S.sound = 'aus'; const n = web.length; gong(); await tick(); assert.equal(web.length, n);
  delete navigator.audioSession; assert.doesNotThrow(() => { applyAudioMode(); primeAudio(); say('Test'); });
  navigator.audioSession = { get type() { return 'auto'; }, set type(v) { throw Error('unsupported'); } };
  assert.doesNotThrow(applyAudioMode);
  S.mixMusic = false; S.callVoice = 'm'; const candidate = JSON.parse(JSON.stringify(S)); normalizeState(candidate, []);
  assert.equal(candidate.mixMusic, false, 'Backup/start normalization preserves explicit interruption mode');
  assert.equal(candidate.callVoice, 'm', 'Voice choice survives');
  const bad = JSON.parse(JSON.stringify(S)); bad.callVoice = '<x>'; normalizeState(bad, []); assert.equal(bad.callVoice, undefined, 'Unknown voice choice is dropped');
  console.log('Audio regression tests passed: Web Audio in music mode, recorded voice, speech fallback, interrupt mode, settings.');
})().catch(e => { console.error(e); process.exitCode = 1; });
`;
eval(harness + '\neval(js.replace(/\\napplyTheme\\(\\);\\nrender\\(\\);[\\s\\S]*$/, "") + ' + JSON.stringify(checks) + ');');
