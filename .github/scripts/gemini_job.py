import json, os, sys, base64, wave, urllib.request, urllib.error, pathlib
KEY = os.environ.get("GEMINI_API_KEY", "")
if not KEY:
    print("NO GEMINI_API_KEY secret"); sys.exit(1)
API = "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent"
def call(model, body):
    req = urllib.request.Request(API.format(model), data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": KEY})
    try:
        with urllib.request.urlopen(req, timeout=300) as r: return json.load(r), None
    except urllib.error.HTTPError as e:
        return None, f"{model}: HTTP {e.code} {e.read().decode()[:400]}"
out = pathlib.Path("gen"); out.mkdir(exist_ok=True)
log = []
for jf in sorted(pathlib.Path("jobs").glob("*.json")):
    job = json.loads(jf.read_text())
    name = jf.stem
    models = job.get("models") or [job.get("model")]
    done = False
    for m in models:
        if job["type"] == "tts":
            sc = {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": job.get("voice", "Charon")}}}
            body = {"contents": [{"parts": [{"text": job["text"]}]}],
                    "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": sc}}
        else:
            body = {"contents": [{"parts": [{"text": job["prompt"]}]}],
                    "generationConfig": {"responseModalities": ["IMAGE"],
                        **({"imageConfig": {"aspectRatio": job["aspect"]}} if job.get("aspect") else {})}}
        res, err = call(m, body)
        if err: log.append(err); continue
        parts = res["candidates"][0]["content"]["parts"]
        data = next((p["inlineData"] for p in parts if "inlineData" in p), None)
        if not data: log.append(f"{m}: no inlineData {json.dumps(res)[:300]}"); continue
        raw = base64.b64decode(data["data"])
        if job["type"] == "tts":
            with wave.open(str(out / f"{name}.wav"), "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(raw)
        else:
            ext = "png" if "png" in data.get("mimeType", "") else "jpg"
            (out / f"{name}.{ext}").write_bytes(raw)
        log.append(f"{name}: OK via {m}"); done = True; break
    jf.unlink()
(out / "log.txt").write_text("\n".join(log))
print("\n".join(log))
