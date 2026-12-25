// Sammelt alles, was Selfcare Studio im Training sagen kann, und zerlegt es in Teile (wie die App: voiceSegs).
// Aufruf im Repo-Hauptordner:  node tools/voice/inventory.cjs  →  tools/voice/phrases.json
// Danach: python3 tools/voice/build_voice.py <Ordner mit den Stimmen>
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0];
const el = () => ({ addEventListener() {}, querySelector: () => null, innerHTML: "", querySelectorAll: () => [], insertAdjacentHTML() {}, appendChild() {}, style: { setProperty() {}, removeProperty() {} }, dataset: {}, getAttribute: () => null, setAttribute() {}, classList: { add() {}, remove() {}, toggle() {} } });
global.document = { getElementById: () => el(), addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], body: el(), documentElement: el() };
global.window = { scrollTo() {} }; global.matchMedia = () => ({ matches: false, addEventListener() {} });
global.requestAnimationFrame = () => {}; global.setInterval = () => {}; global.setTimeout = () => {};
global.localStorage = { getItem: () => null, setItem() {} }; global.navigator = {}; global.MutationObserver = class { observe() {} };
const out = {};
eval(js.replace(/\napplyTheme\(\);\nrender\(\);[\s\S]*$/, "") + `
const add = (t) => voiceSegs(t).forEach((k) => { out[k] = k; });
// 1 feste Sätze: jedes say("…") mit festem Text im Code
[...html.matchAll(/\\bsay\\(\\s*"([^"]+)"/g)].forEach((m) => add(m[1]));
// Sätze aus Bedingungen: say(x ? "A" : "B") und Texte, die über eine Variable gesprochen werden
[...html.matchAll(/\\bsay\\(([^;]{0,400})\\)/g)].forEach((m) => [...m[1].matchAll(/"([^"$]{2,80})"/g)].forEach((q) => add(q[1])));
SAY_EXTRA.forEach(add);
// 2 Übungen: jeder Name (Training, Aufwärmen, Pilates, Mobility, Cardio, Dehnen)
Object.values(EXM).filter((x) => !x.custom).forEach((x) => add("Gleich: " + x.n));
["links", "rechts", "Seitenwechsel: links", "Seitenwechsel: rechts"].forEach(add);
// 3 Sätze und Gewichte (restEnd): „Weiter: Satz 2, 12 Komma 5 Kilo“
for (let i = 1; i <= 12; i++) add("Weiter: Satz " + i);
const kg = new Set();
for (let w = 1; w <= 150; w++) kg.add(String(w));
for (let w = 0; w <= 80; w++) kg.add(w + ",5");
for (let w = 0; w <= 40; w++) { kg.add(w + ",25"); kg.add(w + ",75"); }
kg.forEach((w) => add("x, " + w.replace(",", " Komma ") + " Kilo"));
// 4 Zeiten (Pilates & Mobility, Halten)
for (let s = 5; s <= 180; s += 5) add(s + " Sekunden");
add("Eine Minute"); for (let m = 2; m <= 30; m++) add(m + " Minuten");
`);
delete out.x;
const keys = Object.keys(out).sort();
fs.writeFileSync(path.join(__dirname, "phrases.json"), JSON.stringify(keys, null, 0).replace(/","/g, '",\n"') + "\n");
console.log(keys.length, "Teile");
