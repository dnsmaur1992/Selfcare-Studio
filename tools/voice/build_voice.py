#!/usr/bin/env python3
"""Selfcare Studio: nimmt die Ansage-Bausteine mit einer freien Computerstimme auf (Werkzeug, nicht Teil der App).

Stimmen (Piper, Datensätze CC0 – frei nutzbar ohne Namensnennung), Download und Entpacken in einen Ordner
(Standard tools/voice/models/, nicht im Repo):
  Weiblich: Kerstin   https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-kerstin-low.tar.gz
  Männlich: Thorsten  https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-thorsten-low.tar.gz
Ablauf:
  pip install piper-tts ; node tools/voice/inventory.cjs ; python3 tools/voice/build_voice.py [Stimmen-Ordner] [de-f de-m]
  --missing vorn: vorhandene Bausteine behalten, nur fehlende aufnehmen (sonst ändert sich jeder Baustein ein wenig).
Ergebnis: voice/<pack>.bin (MP3-Bausteine hintereinander, 22 050 Hz mono) und voice/<pack>.json ({"clips": {Teil: [Start, Länge]}}).
Danach in index.html VOICE_V und in sw.js VCACHE auf die neue Prüfsumme setzen (python3 tools/voice/build_voice.py --hash)."""
import hashlib, json, os, subprocess, sys, tempfile, wave

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "voice")
VOICES = {
    # Tempo etwas zügiger als die Vorgabe, wie ein Coach (aus Ringzeit Teil 83)
    "de-f": ("de-kerstin-low", "Kerstin (Piper, CC0)", dict(length_scale=0.9, noise_scale=0.7, noise_w_scale=0.85)),
    "de-m": ("de-thorsten-low", "Thorsten (Piper, CC0)", dict(length_scale=0.9, noise_scale=0.7, noise_w_scale=0.85)),
}


def voice_hash():
    h = hashlib.sha256()
    for f in sorted(os.listdir(OUT)):
        if f.endswith((".json", ".bin")):
            h.update(f.encode()); h.update(open(os.path.join(OUT, f), "rb").read())
    return h.hexdigest()[:10]


def model(models, name):
    for d, _, files in os.walk(models):
        if name + ".onnx" in files:
            return os.path.join(d, name + ".onnx")
    sys.exit(f"Stimme {name} fehlt in {models} – siehe die Links oben in dieser Datei")


def main():
    args = sys.argv[1:]
    if args[:1] == ["--hash"]:
        print(voice_hash()); return
    missing = args[:1] == ["--missing"]
    if missing:
        args = args[1:]
    models = args[0] if args else os.path.join(ROOT, "tools", "voice", "models")
    packs = args[1:] or list(VOICES)
    from piper import PiperVoice, SynthesisConfig
    parts = json.load(open(os.path.join(ROOT, "tools", "voice", "phrases.json"), encoding="utf-8"))
    os.makedirs(OUT, exist_ok=True)
    for pack in packs:
        name, label, speed = VOICES[pack]
        voice = PiperVoice.load(model(models, name))
        cfg = SynthesisConfig(**speed)
        idx, blob = {}, bytearray()
        if missing and os.path.exists(os.path.join(OUT, pack + ".json")):
            old = json.load(open(os.path.join(OUT, pack + ".json"), encoding="utf-8"))["clips"]
            data = open(os.path.join(OUT, pack + ".bin"), "rb").read()
            for key, (off, ln) in sorted(old.items(), key=lambda kv: kv[1][0]):
                if key in parts:
                    idx[key] = [len(blob), ln]; blob += data[off:off + ln]
        with tempfile.TemporaryDirectory() as tmp:
            for key in parts:
                if key in idx:
                    continue
                said = key.replace("-", " ").replace("&", " und ")
                wav, mp3 = os.path.join(tmp, "p.wav"), os.path.join(tmp, "p.mp3")
                with wave.open(wav, "wb") as w:
                    voice.synthesize_wav(said, w, cfg)
                # Stille an beiden Enden weg; lauter und klarer über Musik (Ringzeit Teil 82): Brummen unter 120 Hz weg,
                # Präsenz +4 dB um 3 kHz, +12 dB mit Begrenzer; MP3 mono 22 050 Hz (16 kHz blieb auf dem iPhone stumm)
                subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af",
                                "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                                "highpass=f=120,equalizer=f=3000:t=q:w=1:g=4,volume=12dB,alimiter=limit=0.95:attack=1:release=30:level=disabled",
                                "-ac", "1", "-ar", "22050", "-b:a", "32k", mp3], check=True)
                data = open(mp3, "rb").read()
                idx[key] = [len(blob), len(data)]; blob += data
        open(os.path.join(OUT, pack + ".bin"), "wb").write(blob)
        json.dump({"voice": label, "clips": idx}, open(os.path.join(OUT, pack + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(pack, len(idx), "Bausteine,", round(len(blob) / 1024), "KB")
    print("Prüfsumme:", voice_hash())


if __name__ == "__main__":
    main()
