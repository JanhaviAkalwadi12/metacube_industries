"""Download the Pexels photos used on the site into public/assets/photos and
point index.html at the local copies (so the site no longer depends on the Pexels CDN).

Run once from the project root, with internet access:
    python tools/fetch_photos.py
Standard library only. Re-running is safe.
"""
import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = ROOT / "public" / "index.html"
OUT = ROOT / "public" / "assets" / "photos"
OUT.mkdir(parents=True, exist_ok=True)

html = HTML.read_text(encoding="utf-8")
pat = re.compile(r"https://images\.pexels\.com/photos/(\d+)/pexels-photo-\1\.jpeg\?[^\"\s,]*")
ids = sorted(set(m.group(1) for m in pat.finditer(html)))
ok = set()
for i in ids:
    dest = OUT / f"pexels-{i}.jpg"
    if not dest.exists():
        url = f"https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w=1920"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            dest.write_bytes(urllib.request.urlopen(req, timeout=30).read())
        except Exception as e:  # keep remote URL for failures
            print("FAILED", i, e)
            continue
    ok.add(i)
    print("ok", dest.name)

html = re.sub(r'\s+srcset="[^"]*images\.pexels\.com[^"]*"', "", html)
html = re.sub(r'\s+imagesrcset="[^"]*"', "", html)
html = pat.sub(lambda m: f"/assets/photos/pexels-{m.group(1)}.jpg" if m.group(1) in ok else m.group(0), html)
HTML.write_text(html, encoding="utf-8")
print(f"Done: {len(ok)}/{len(ids)} photos localised.")
