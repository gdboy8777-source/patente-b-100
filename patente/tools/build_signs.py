import json, re, time, base64, urllib.request, urllib.parse, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from make_icons import api, UA
PFX = "File:Italian traffic signs - "
meta = json.load(open("/tmp/signs/meta.json"))
OKL = ("public domain", "cc0")
ALLOWED = OKL + ("cc by-sa 3.0", "cc by-sa 4.0", "cc by 3.0")
by_key = {}
for t, v in meta.items():
    base = t[len(PFX):] if t.startswith(PFX) else t
    key, ext = base.rsplit(".", 1)
    if v["size"] < 300 or v["lic"] not in ALLOWED: continue
    if ext.lower() not in ("svg", "png", "jpg", "gif"): continue
    by_key.setdefault(key, []).append((0 if v["lic"] in OKL else 1, 0 if ext == "svg" else 1, v["size"], t, v, ext))
lines = [l.rstrip("\n") for l in open("tools/signs_master.txt", encoding="utf-8") if l.strip() and not l.startswith("#")]
entries, missing = [], []
for l in lines:
    key, cat, bn, tip = [x.strip() for x in l.split("|")]
    c = by_key.get(key)
    if not c: missing.append(key); continue
    c.sort(key=lambda x: x[:3]); entries.append((key, cat, bn, tip, c[0]))
print("resolved", len(entries), "missing", missing)
# artist info
titles = [e[4][3] for e in entries]
artist = {}
for i in range(0, len(titles), 50):
    d = api(action="query", titles="|".join(titles[i:i+50]), prop="imageinfo", iiprop="extmetadata")
    for p in d["query"]["pages"].values():
        ii = p.get("imageinfo")
        if ii: artist[p["title"]] = re.sub("<[^>]+>", "", ii[0]["extmetadata"].get("Artist", {}).get("value", "")).strip()[:80]
    time.sleep(0.6)
import xml.etree.ElementTree as ET
SVGNS = "http://www.w3.org/2000/svg"
ET.register_namespace("", SVGNS); ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")
def clean_svg(raw):
    big = len(raw) > 50000
    try:
        root = ET.fromstring(raw)
    except Exception:
        return raw
    def strip(el):
        for ch in list(el):
            tag = ch.tag if isinstance(ch.tag, str) else ""
            ns = tag[1:].split("}")[0] if tag.startswith("{") else ""
            local = tag.split("}")[-1]
            style = ch.get("style", "")
            if (ns and ns != SVGNS) or local in ("metadata", "title", "desc") or (local == "image" and big) \
               or re.search(r"display:\s*none", style) or ch.get("display") == "none":
                el.remove(ch); continue
            strip(ch)
        for a in list(el.attrib):
            if a.startswith("{") and not a.startswith("{http://www.w3.org/1999/xlink}") and not a.startswith("{http://www.w3.org/XML"):
                del el.attrib[a]
        if el.get("id", "").startswith(("path", "g", "rect", "svg", "layer", "defs")): pass
    strip(root)
    out = ET.tostring(root, encoding="unicode")
    out = re.sub(r">\s+<", "><", out)
    return out.strip().encode()
os.makedirs("/tmp/signs/raw", exist_ok=True)
out = []
for n, (key, cat, bn, tip, c) in enumerate(entries):
    _, _, size, title, v, ext = c
    fn = f"/tmp/signs/raw/{n}.{ext}"
    if not os.path.exists(fn):
        for attempt in range(8):
            try:
                req = urllib.request.Request(v["url"], headers={"User-Agent": UA})
                raw = urllib.request.urlopen(req, timeout=60).read(); break
            except Exception as ex:
                print("retry", key, str(ex)[:40]); time.sleep(15 + attempt * 10 if "429" in str(ex) else 3)
        else:
            missing.append(key); continue
        open(fn, "wb").write(raw); time.sleep(1.2)
    raw = open(fn, "rb").read()
    mime = {"svg": "image/svg+xml", "png": "image/png", "jpg": "image/jpeg", "gif": "image/gif"}[ext]
    if ext == "svg": raw = clean_svg(raw)
    fig = re.search(r"figura\s+([IVX]+)\s*(\d+(?:-[a-z])?)", key, re.I)
    mod = re.search(r"modello\s+([IVX]+)\s*([\w\-]+)", key, re.I)
    name = re.sub(r"\s*\((figura|modello)[^)]*\)", "", key).strip()
    name = name[0].upper() + name[1:]
    out.append({"id": f"{cat}-{n:03d}", "cat": cat, "it": name, "bn": bn, "figura": (f"{fig.group(1)} {fig.group(2)}" if fig else (f"mod. {mod.group(1)} {mod.group(2)}" if mod else "")),
                "img": f"data:{mime};base64," + base64.b64encode(raw).decode(), "tip": "" if tip == "-" else tip,
                "lic": v["lic"].upper().replace("PUBLIC DOMAIN", "Public domain"), "file": title.replace("File:", ""), "artist": artist.get(title, "")})
json.dump(out, open("/tmp/signs/signs_out.json", "w", ensure_ascii=False and None) if False else open("/tmp/signs/signs_out.json", "w", encoding="utf-8"), ensure_ascii=False)
print("DONE", len(out), "missing", missing, "bytes", sum(len(o["img"]) for o in out))
