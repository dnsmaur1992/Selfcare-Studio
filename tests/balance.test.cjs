// Version 5.1: Abgleich mit Selfcare Balance über die Zwischenablage (Paket „selfcare-sync“).
// Aufruf im Repo-Hauptordner:  node tests/balance.test.cjs
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, process.argv[2] || "index.html"), "utf8");
const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0];
const el = () => ({ addEventListener() {}, querySelector: () => null, innerHTML: "", querySelectorAll: () => [], insertAdjacentHTML() {}, appendChild() {}, remove() {}, style: { setProperty() {}, removeProperty() {} }, dataset: {}, getAttribute: () => null, setAttribute() {}, removeAttribute() {}, classList: { add() {}, remove() {}, toggle() {} } });
global.document = { getElementById: () => el(), createElement: el, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], body: el(), documentElement: el() };
global.window = { scrollTo() {} }; global.matchMedia = () => ({ matches: false, addEventListener() {} });
global.requestAnimationFrame = () => {}; global.setInterval = () => {}; global.setTimeout = () => {};
global.localStorage = { getItem: () => null, setItem() {} }; global.navigator = {}; global.MutationObserver = class { observe() {} };
let n = 0, fails = 0;
const ok = (c, msg) => { n++; if (!c) { fails++; console.log("✗ " + msg); } else console.log("✓ " + msg); };
eval(js.replace(/\napplyTheme\(\);\nrender\(\);[\s\S]*$/, "") + String.raw`
render = () => {}; renderSheet = () => {}; toast = () => {};
const D = (i) => dayKey(addDays(new Date(), -i)), at = (i, h = 17) => { const x = addDays(new Date(), -i); x.setHours(h, 30, 0, 0); return x.toISOString(); };
const item = [{ g: "beine", ex: "beinpresse", reps: [10, 15], sets: 3, log: [{ w: "40", r: "12", done: true }] }];
S.setup = true; S.name = "Anna"; S.outfit = "lavendel"; S.hair = { style: "zopf", color: "#5A3A2A" }; S.fig = { body: "curvy", sex: "w", skin: "#D59E78" }; S.accent = "petrol"; S.theme = "dark";
S.body = { birth: "1979-05-10", year: 1979, height: 168 };
S.sessions = [
  { id: "a", date: at(3), type: "kraft", name: "Tag A", dur: 52, rpe: 7, items: item },
  { id: "b", date: at(2), type: "pilates", name: "Pilates", dur: 35, items: item },
  { id: "c", date: at(200), type: "kraft", name: "Alt", dur: 40, items: item },
];
S.measures = [{ d: at(10, 8), gewicht: 71.4, taille: 82, huefte: 102, po: 99, ober: 59 }, { d: at(4, 8), gewicht: 70.9 }];

/* Paket an Balance */
const P1 = JSON.parse(balPacket());
ok(P1.sync === "selfcare-sync" && P1.v === 1 && P1.from === "selfcare-studio" && P1.range.to === D(0) && P1.range.from === D(120), "Paket hat Kennung, Absender und Zeitraum der letzten 120 Tage");
ok(P1.log.length === 2 && P1.log[0].date === D(3) && P1.log[0].minutes === 52 && P1.log[0].type === "kraft" && P1.log[0].rpe === 7 && !("rpe" in P1.log[1]), "Einheiten: Datum, Dauer, Art, Anstrengung – nur im Zeitraum");
ok(!JSON.stringify(P1.log).includes("beinpresse") && !("items" in P1.log[0]) && !("name" in P1.log[0]), "Keine Übungen, Gewichte oder Namen der Einheiten im Paket");
ok(P1.weights.length === 2 && P1.weights[0].date === D(10) && P1.weights[0].kg === 71.4, "Gewichte je Tag");
ok(P1.measures.length === 1 && P1.measures[0].waist === 82 && P1.measures[0].hip === 102 && P1.measures[0].glutes === 99 && P1.measures[0].thigh === 59, "Maße mit Balance-Namen (waist, hip, glutes, thigh)");
ok(P1.profile.birth === "1979-05-10" && P1.profile.height === "168" && P1.profile.at > 0, "Profil mit eigenem Zeitstempel");
ok(P1.figure.outfit === "lavendel" && P1.figure.hair.style === "zopf" && P1.figure.body.body === "curvy" && P1.look.theme === "dark" && P1.look.accent === "petrol", "Figur und Farben für Balance");
ok(!("name" in P1) && !JSON.stringify(P1).includes("Anna"), "Der Name bleibt in Studio");

/* Paket von Balance übernehmen */
const mk = (o) => JSON.stringify(Object.assign({ sync: "selfcare-sync", v: 1, from: "selfcare-balance", at: new Date().toISOString(), profile: { at: 0 }, weights: [], measures: [] }, o));
ok(balParse(mk({})) && !balParse("kein json") && !balParse('{"sync":"x","v":1}') && !balParse(mk({}).replace('"v":1', '"v":2')) && !balParse(null), "balParse erkennt nur gültige Pakete");
ok(balMerge(JSON.parse(mk({ from: "selfcare-studio" }))) === null, "Eigenes Paket wird nicht übernommen");
let r = balMerge(JSON.parse(mk({ weights: [{ date: D(4), kg: 99 }, { date: D(1), kg: 70.2 }, { date: D(0), kg: 69.8 }], measures: [{ date: D(1), waist: 81, hip: 101 }, { date: D(10), waist: 90 }] })));
const wOn = (d) => (S.measures.find((q) => dayKey(new Date(q.d)) === d) || {});
ok(r.nw === 2 && wOn(D(4)).gewicht === 70.9 && wOn(D(1)).gewicht === 70.2 && wOn(D(0)).gewicht === 69.8, "Gewichte nur ergänzt – am selben Tag bleibt der eigene Wert");
ok(r.nm === 1 && wOn(D(1)).taille === 81 && wOn(D(1)).huefte === 101 && wOn(D(10)).taille === 82, "Maße nur ergänzt");
ok(S.measures.every((q, i, a) => i === 0 || new Date(a[i - 1].d) <= new Date(q.d)), "Messungen bleiben nach Datum sortiert");
r = balMerge(JSON.parse(mk({ weights: [{ date: D(1), kg: 70.2 }] })));
ok(r.nw === 0 && r.nm === 0, "Zweimal dasselbe Paket zählt nichts doppelt");
/* Profil: neuere Änderung gewinnt, leere überschreiben nie */
r = balMerge(JSON.parse(mk({ profile: { birth: "1980-01-01", height: 170, at: 1 } })));
ok(!r.prof && S.body.birth === "1979-05-10" && S.body.height === 168, "Ältere Angaben aus Balance ändern nichts");
r = balMerge(JSON.parse(mk({ profile: { birth: "1979-05-11", height: 169, at: Date.now() + 1000 } })));
ok(r.prof && S.body.birth === "1979-05-11" && S.body.year === 1979 && S.body.height === 169, "Neuere Angaben aus Balance gewinnen");
r = balMerge(JSON.parse(mk({ profile: { birth: "", height: null, at: Date.now() + 5000 } })));
ok(S.body.birth === "1979-05-11" && S.body.height === 169, "Leere Angaben überschreiben nie");
/* Unsinn und Schadtext */
const XS = '<img src=x onerror="window.__x=1">';
const before = JSON.stringify(S.measures);
r = balMerge(JSON.parse(mk({ profile: { birth: XS, height: XS, at: Date.now() + 9000 }, weights: [{ date: XS, kg: 70 }, { date: D(2), kg: XS }, { date: D(2), kg: 1e9 }, null, 5], measures: [{ date: D(2), waist: XS, hip: -5, glutes: 1e9 }, { date: "__proto__" }] })));
ok(r.nw === 0 && r.nm === 0 && JSON.stringify(S.measures) === before && S.body.birth === "1979-05-11" && S.body.height === 169 && !({}).polluted, "Schadtext und unsinnige Werte werden verworfen");
ok(!JSON.stringify(S).includes("onerror"), "Nichts aus dem Schadtext im Zustand");
/* Prüfen beim Laden (normalizeState) */
const st = { sessions: [], measures: [], days: [], weeks: {}, bal: { at: XS, copyAt: 5, nw: -3, nm: 1e9, prof: "ja", used: true, evil: XS, p: { birth: XS, height: 999, at: "x" } } };
normalizeState(st, []);
ok(st.bal.copyAt === 5 && !("at" in st.bal) && st.bal.nw === 0 && st.bal.nm === 1e5 && st.bal.prof === false && st.bal.used === true && !("evil" in st.bal) && st.bal.p.birth === "" && st.bal.p.height === "" && st.bal.p.at === 0, "Abgleich-Daten werden beim Laden geprüft");
/* Profil-Seite und Blatt ohne Fehler */
U.balRes = { res: { nw: 2, nm: 1, prof: true }, copied: true };
ok(/Von Selfcare Balance übernommen/.test(balSheet()) && /2 neue Gewichte/.test(balSheet()) && /Für Selfcare Balance kopiert/.test(balSheet()), "Ergebnis-Blatt nennt, was übernommen und kopiert wurde");
U.balRes = { res: null, copied: false, noRead: true };
ok(/ließ sich nicht lesen/.test(balSheet()) && /data-a="balcopy"/.test(balSheet()), "Ohne Lesen und Kopieren: Hinweis und Knopf zum Kopieren");
ok(/data-a="balrun"/.test(balPage()) && /Was du isst, bleibt in Balance/.test(balPage()), "Profilseite Selfcare Balance");
ok(S_VERSION === "5.1" && NEWS.v === "5.1" && /Selfcare Balance/.test(NEWS.items[0][0]), "Version 5.1 mit Neuigkeiten");
`);
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
ok(sw.includes('const CACHE = "selfcare-studio-5.1"'), "Cache-Name in sw.js passt zu Version 5.1");
console.log(fails ? `${fails} von ${n} Tests (5.1) fehlgeschlagen` : `${n} von ${n} Tests (5.1) bestanden`);
process.exit(fails ? 1 : 0);
