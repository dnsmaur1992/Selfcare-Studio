// Version 5.0: Stoppuhr, Stufen, Form halten, Bewegung, Entlastung, Hinweise, Figur, Haus-Übungen, eingebaute Stimme.
// Aufruf im Repo-Hauptordner:  node tests/v5.test.cjs
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, process.argv[2] || "index.html"), "utf8");
const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).sort((a, b) => b.length - a.length)[0];
const el = () => ({ addEventListener() {}, querySelector: () => null, innerHTML: "", querySelectorAll: () => [], insertAdjacentHTML() {}, appendChild() {}, style: { setProperty() {}, removeProperty() {} }, dataset: {}, getAttribute: () => null, setAttribute() {}, classList: { add() {}, remove() {}, toggle() {} } });
global.document = { getElementById: () => el(), addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], body: el(), documentElement: el() };
global.window = { scrollTo() {} }; global.matchMedia = () => ({ matches: false, addEventListener() {} });
global.requestAnimationFrame = () => {}; global.setInterval = () => {}; global.setTimeout = () => {};
global.localStorage = { getItem: () => null, setItem() {} }; global.navigator = {}; global.MutationObserver = class { observe() {} };
let n = 0, fails = 0;
const ok = (c, msg) => { n++; if (!c) { fails++; console.log("✗ " + msg); } else console.log("✓ " + msg); };
const phrases = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/voice/phrases.json"), "utf8"));
const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
const vhash = (() => { const h = crypto.createHash("sha256"); fs.readdirSync(path.join(ROOT, "voice")).filter((f) => /\.(json|bin)$/.test(f)).sort().forEach((f) => { h.update(f); h.update(fs.readFileSync(path.join(ROOT, "voice", f))); }); return h.digest("hex").slice(0, 10); })();
const packs = Object.fromEntries(["de-f", "de-m"].map((k) => [k, JSON.parse(fs.readFileSync(path.join(ROOT, "voice", k + ".json"), "utf8"))]));
eval(js.replace(/\napplyTheme\(\);\nrender\(\);[\s\S]*$/, "") + String.raw`
render = () => {}; renderSheet = () => {}; toast = () => {}; closeSheet = () => {}; flash = () => {};
S.days = tmplDays(3); S.setup = true;
const today = dayKey(new Date());
/* Stoppuhr */
S.active = { steps: [{ k: "item", id: "a" }], items: [{ id: "a", ex: "sideplank", g: "bauch", reps: [30, 45], log: [{ w: "", r: "", done: false }, { w: "", r: "", done: false }] }], pos: 0, ph: "sets", start: Date.now(), type: "kraft" };
setDone = function () { const it = S.active.items[0]; it.log.find((q) => !q.done).done = true; S.active.ph = "rest"; };
holdGo();
ok(S.active.hold && S.active.hold.side === "links" && S.active.hold.goal === 30, "Stoppuhr startet links mit Ziel 30 s");
S.active.hold.t0 -= 34000; holdStop();
ok(S.active.hold.side === "rechts" && S.active.hold.got.links === 34 && S.active.hold.sw, "Stopp links → 10 s Seitenwechsel, links 34 s gemerkt");
S.active.hold.sw = null; S.active.hold.t0 = Date.now() - 29000; holdStop();
const L0 = S.active.items[0].log[0];
ok(L0.done && L0.rL === "34" && L0.rR === "29" && L0.r === "29", "Beide Seiten gespeichert, die schwächere zählt");
ok(holdCap(30) === 120 && holdCap(90) === 270 && holdCap(200) === 300, "Obergrenze 3 × Ziel, 2–5 Minuten");
S.active.ph = "sets"; S.active.hold = { t0: Date.now() - 125000, side: "", got: {}, goal: 30 }; S.active.items[0].ex = "plank"; holdTick();
ok(!S.active.hold && !S.active.items[0].log[1].done && /selbst eintragen/.test(S.active.msg), "Vergessene Stoppuhr trägt nichts ein");
ok(cleanLogs([{ w: "", r: "30", done: true, rL: "31", rR: "x" }], counter())[0].rL === "31" && !("rR" in cleanLogs([{ r: "1", rR: "x" }], counter())[0]), "Seitenwerte werden geprüft übernommen");
ok(holdSane({ t0: Date.now(), side: "links", got: { links: 3 }, goal: 30 }) && !holdSane({ t0: "x", side: "links", goal: 30 }) && !holdSane({ side: "oben", goal: 30 }), "Gespeicherte Stoppuhr wird auf Form geprüft");
S.active = null;
/* Haus-Übungen und Ausstattung */
const homeIds = EX.filter((x) => x.home).map((x) => x.id);
ok(homeIds.length >= 12 && homeIds.every((id) => EXM[id].anim && EXM[id].tips.length >= 2), "Haus-Übungen haben Animation und Tipps (" + homeIds.length + ")");
U.setup = null;
ok(!inStudio(EXM.chair_squat) && !inStudio(EXM.bottle_curl) && inStudio(EXM.wall_push), "Im Studio keine Stuhl- oder Flaschenübungen");
U.setup = { home: KEEP_WHERE.band.eq, keepMin: 30 };
ok(inStudio(EXM.chair_squat) && inStudio(EXM.bottle_press) && !inStudio(EXM.legpress), "Zu Hause mit Band & Stuhl: Hausübungen ja, Maschinen nein");
const hm = buildMini([]);
ok(hm.length >= 3 && hm.every((i) => inStudio(EXM[i.ex])) && hm.some((i) => EXM[i.ex].home), "Mini zu Hause nutzt die Hausausstattung: " + hm.map((i) => i.ex).join(", "));
U.setup = { home: [], keepMin: 20 };
const hb = buildMini([]);
ok(hb.every((i) => EXM[i.ex].eq.every((e) => e === "matte")) && miniTotal([], hb) <= 20, "Ohne Geräte nur Matte und höchstens 20 Minuten");
U.setup = null;
ok(Object.keys(EQUIP).filter((k) => HOME_EQ.includes(k)).length === 2 && !eqGroups().includes("Wasserflaschen"), "Hausausstattung erscheint nicht in der Studio-Geräteliste");
/* Stufen */
let nav = ladderNav("pushup");
ok(nav && nav.down === "pushup_incline" && !nav.up, "Liegestütz im Studio: leichter = an der Bank");
ok(ladderNav("bwsquat").up === "lunge_bw" && ladderNav("bridge").up === "ht_single", "Kniebeuge und Brücke haben eine schwerere Stufe");
S.limits = { wrist: true }; ok(ladderNav("pushup") === null || ladderNav("pushup").down !== "pushup_incline", "Einschränkung überspringt Stufen"); S.limits = {};
S.ladder = { push: "wall_push" };
const al = applyLadder([{ ex: "pushup", g: "brust", reps: [8, 12] }, { ex: "bwsquat", g: "quad", reps: [12, 15] }]);
ok(al[0].ex === "wall_push" && al[1].ex === "bwsquat", "Gewählte Stufe wird eingeplant");
const stL = JSON.parse(JSON.stringify(S)); stL.ladder = { push: "legpress", bogus: "x", squat: "chair_squat" }; normalizeState(stL, []);
ok(JSON.stringify(stL.ladder) === JSON.stringify({ squat: "chair_squat" }), "Stufen-Wahl aus Backups geprüft");
S.ladder = {};
S.sessions = [0, 1].map((i) => ({ id: "t" + i, date: new Date(Date.now() - (5 - i) * 864e5).toISOString(), type: "kraft", items: [{ ex: "bwsquat", g: "quad", reps: [12, 15], log: [{ w: "", r: "15", done: true }, { w: "", r: "16", done: true }] }] }));
ok(topTwice("bwsquat") && /bereit/.test(ladderLine({ ex: "bwsquat" })), "Zweimal das Ziel → Vorschlag der nächsten Stufe");
S.sessions[1].items[0].log[1].r = "12"; ok(!topTwice("bwsquat"), "Einmal verfehlt → kein Vorschlag");
S.sessions = [];
/* Form halten */
S.keep = [{ id: "k1", why: "urlaub", from: today, to: dayKey(addDays(new Date(), 5)), n: 2, min: 20, where: "bw" }];
ok(keepNow() && keepNow().id === "k1", "Form halten läuft");
ok(missedSlots().length === 0, "Während Form halten gilt nichts als verpasst");
ok(pausedWeeks().has(weekKey(new Date())), "Die Wochenserie bleibt in Form-halten-Wochen");
ok(/Kurze Einheit starten \(20 Min\)/.test(keepCard()), "Startseite zeigt Form halten mit Start-Knopf");
const stK = JSON.parse(JSON.stringify(S)); stK.keep.push({ id: "bad", why: "x", from: "2026-01-01", to: "2026-01-02", n: 9, min: 5, where: "bw" }, { id: "k2", why: "reise", from: "2026-02-10", to: "2026-02-01", where: "bw" }); normalizeState(stK, []);
ok(stK.keep.length === 1 && stK.keep[0].id === "k1", "Ungültige Zeiträume aus Backups verworfen");
U.keepF = { id: "", why: "urlaub", from: today, to: dayKey(addDays(new Date(), 80)), n: 2, min: 20, where: "bw" }; keepSave();
ok(/zwei Monate/.test(U.keepErr) && S.keep.length === 1, "Höchstens zwei Monate am Stück");
U.keepF = { id: "", why: "urlaub", from: today, to: dayKey(addDays(new Date(), 2)), n: 2, min: 20, where: "bw" }; keepSave();
ok(/überschneidet/.test(U.keepErr), "Überschneidende Zeiträume werden abgelehnt");
S.keep = []; U.keepF = null; U.keepErr = "";
/* Bewegung */
S.moves = [{ id: "m1", k: "walk", d: today, min: 30 }, { id: "m2", k: "swim", d: dayKey(addDays(new Date(), -30)), min: 45 }];
ok(movesWeek().n === 1 && movesWeek().min === 30, "Bewegung zählt für die Woche");
const stM = JSON.parse(JSON.stringify(S)); stM.moves.push({ k: "<x>", d: today, min: 3 }, { k: "walk", d: "gestern", min: 3 }, { k: "bike", d: today, min: 99999 }); normalizeState(stM, []);
ok(stM.moves.length === 3 && stM.moves[2].min === 600, "Bewegungen aus Backups geprüft und begrenzt");
S.moves = [];
/* Entlastung selbst steuern */
const wk = thisWeek(); delete wk.deload; S.lastDeload = "2026-W30";
deloadAct("deloadstart");
ok(wk.deload === "man" && S.lastDeload === weekKey(new Date()) && loadFactor().why.includes("selbst gestartete Entlastungswoche"), "Entlastungswoche selbst gestartet");
deloadAct("deloadend");
ok(!wk.deload && S.lastDeload === "2026-W30", "Beendet: der alte Zyklus gilt wieder");
wk.deload = "plan"; deloadAct("deloadend"); ok(wk.skipDeload, "Geplante Entlastung lässt sich beenden"); deloadAct("deloadundo"); ok(!wk.skipDeload, "… und zurückholen"); delete wk.deload;
/* Hinweise */
const hs = hintStack([["missed", "<div class=card>A</div>"], ["backup", "<div class=card>B</div>"], ["year", "<div class=card>C</div>"], ["msg", "<div class=card>D</div>"]]);
ok((hs.match(/class="hintw"/g) || []).length === 3 && /Weitere Hinweise \(2\)/.test(hs), "Höchstens zwei Hinweise oben, der Rest gefaltet");
S.hide = { backup: true }; ok(!/>B</.test(hintStack([["backup", "<div class=card>B</div>"]])), "Ausgeblendeter Hinweis erscheint nicht");
const stH = JSON.parse(JSON.stringify(S)); stH.hide = { backup: true, evil: true, year: "ja" }; normalizeState(stH, []); ok(JSON.stringify(stH.hide) === '{"backup":true}', "Ausgeblendete Hinweise aus Backups geprüft");
S.hide = {};
/* Figur */
const stF = JSON.parse(JSON.stringify(S)); stF.fig = { body: "rund", sex: "m", skin: "#5C3824", beard: true, x: 1 }; normalizeState(stF, []);
ok(JSON.stringify(stF.fig) === '{"body":"rund","sex":"m","skin":"#5C3824","beard":true}', "Figur-Einstellungen bleiben erhalten");
const stF2 = JSON.parse(JSON.stringify(S)); stF2.fig = { body: "riesig", sex: "q", skin: "red;}", beard: "ja" }; normalizeState(stF2, []);
ok(JSON.stringify(stF2.fig) === "{}", "Unbekannte Figur-Werte werden verworfen");
ok(Object.keys(BUILDS).length === 6 && Object.keys(SEXES).length === 3 && SKINS.length === 7, "Sechs Staturen, drei Geschlechter, sechs Hautfarben");
S.fig = { body: "curvy", shape: { b: 3, x: 9 }, tone: "muscle" }; const fs0 = figShape();
ok(fs0.c === 3 && fs0.p === 3 && fs0.b === 3 && fs0.tone === "muscle" && !("x" in fs0), "Rundungen: Vorgabe der Statur, einzeln überschreibbar");
const stS = JSON.parse(JSON.stringify(S)); stS.fig.shape = { b: 3, c: 7, evil: 1 }; stS.fig.tone = "x"; normalizeState(stS, []);
ok(JSON.stringify(stS.fig.shape) === '{"b":3}' && !stS.fig.tone, "Rundungen aus Backups geprüft"); S.fig = {};
ok(/data-a="figskin"/.test(figPicker()) && /data-a="figbody"/.test(figPicker()) && /data-a="figsex"/.test(figPicker()) && /data-a="figbeard"/.test(figPicker()), "Figur-Auswahl im Profil");
/* Eingebaute Stimme */
ok(VOICE_V === vhash, "VOICE_V passt zu den Sprachdateien (" + vhash + ")");
ok(sw.includes('"selfcare-studio-voice-' + VOICE_V + '"') && sw.includes('"selfcare-studio-' + S_VERSION + '"'), "Service Worker: Sprach-Speicher und App-Speicher mit richtigem Namen");
const lit = [...html.matchAll(/\bsay\(\s*"([^"]+)"/g)].map((m) => m[1]).concat(SAY_EXTRA);
const miss = lit.flatMap((t) => voiceSegs(t)).filter((k) => !phrases.includes(k));
ok(!miss.length, "Jeder feste Ansagesatz ist aufgenommen" + (miss.length ? ": " + miss.slice(0, 4).join(" | ") : ""));
const nameMiss = Object.values(EXM).filter((x) => !x.custom).flatMap((x) => voiceSegs(x.n)).filter((k) => !phrases.includes(k));
ok(!nameMiss.length, "Jeder Übungsname ist aufgenommen" + (nameMiss.length ? ": " + nameMiss.slice(0, 4).join(" | ") : ""));
ok(["weiter", "satz 3", "12 komma 5 kilo", "40 kilo", "30 sekunden", "eine minute", "seitenwechsel", "links"].every((k) => phrases.includes(k)), "Sätze, Gewichte und Zeiten sind aufgenommen");
ok(Object.values(packs).every((p) => phrases.every((k) => p.clips[k]) && Object.keys(p.clips).length === phrases.length), "Beide Stimmen haben jeden Baustein");
ok(/CC0/.test(packs["de-f"].voice) && /CC0/.test(packs["de-m"].voice), "Freie Stimmen (CC0)");
ok(voiceSegs("Weiter: Satz 2, 17 Komma 5 Kilo").join("|") === "weiter|satz 2|17 komma 5 kilo", "Ansage wird wie beim Aufnehmen zerlegt");
/* Version */
ok(S_VERSION === NEWS.v && +S_VERSION.split(".")[0] >= 5 && NEWS.old.some((o) => o.v === "5.0"), "Version 5.x, 5.0 unter „Frühere Versionen“");
console.log(n - fails + " von " + n + " Tests (5.0) bestanden");
if (fails) process.exitCode = 1;
`);
