import json, os, re, time, urllib.parse, urllib.request
UA = "PatenteBStudyApp/1.0 (https://example.org/patente; patente.study@example.org) python-urllib"
API = "https://commons.wikimedia.org/w/api.php?"
PREFIX = "Italian traffic signs"
OK_LIC = ("public domain", "cc0")
def api(**kw):
    kw["format"] = "json"
    req = urllib.request.Request(API + urllib.parse.urlencode(kw), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read().decode())
def all_titles():
    out, cont = [], None
    while True:
        kw = dict(action="query", list="allpages", apprefix=PREFIX, aplimit=500, apnamespace=6, apfilterredir="nonredirects")
        if cont: kw["apcontinue"] = cont
        d = api(**kw); out += [m["title"] for m in d["query"]["allpages"]]
        cont = d.get("continue", {}).get("apcontinue")
        if not cont: break
        time.sleep(0.6)
    return out
def meta(titles):
    res = {}
    for i in range(0, len(titles), 50):
        d = api(action="query", titles="|".join(titles[i:i+50]), prop="imageinfo", iiprop="url|extmetadata|size")
        for p in d.get("query", {}).get("pages", {}).values():
            ii = p.get("imageinfo")
            if not ii: continue
            ii = ii[0]; md = ii.get("extmetadata", {})
            res[p["title"]] = {"url": ii["url"].split("?")[0], "lic": md.get("LicenseShortName", {}).get("value", "").lower(), "size": ii.get("size", 0)}
        time.sleep(0.6)
    return res
if __name__ == "__main__":
    t = all_titles(); print("titles", len(t))
    m = meta(t)
    json.dump(m, open("/tmp/signs/meta.json", "w"), ensure_ascii=False)
    ok = {k: v for k, v in m.items() if v["lic"] in OK_LIC and v["size"] >= 300}
    print("meta", len(m), "ok", len(ok), "total bytes", sum(v["size"] for v in ok.values()))
    json.dump(ok, open("/tmp/signs/ok.json", "w"), ensure_ascii=False)
