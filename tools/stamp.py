"""Stamps the page version so open pages reload themselves after an update.

index.html loads app.js?v=<stamp>, and version.json holds the same stamp. Open pages check version.json every
minute (and when you come back to the tab) and reload when it differs from the app.js they're running.

Run after changing index.html or app.js (build_snapshot.py runs it too):

    python tools/stamp.py           # update the stamp
    python tools/stamp.py --check   # exit 1 if the stamp is out of date
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = re.compile(r'src="app\.js(?:\?v=[0-9a-f]*)?"')


def stamp(check=False):
    """Returns (stamp, out_of_date). Writes index.html and version.json unless check is set."""
    html_path, ver_path = ROOT / "index.html", ROOT / "version.json"
    html = html_path.read_text(encoding="utf-8")
    if len(SRC.findall(html)) != 1:
        sys.exit("index.html must load app.js exactly once")
    digest = hashlib.sha256()
    digest.update((ROOT / "app.js").read_bytes())
    digest.update(b"\0")
    digest.update(SRC.sub('src="app.js"', html).encode("utf-8"))
    v = digest.hexdigest()[:12]

    new_html = SRC.sub(f'src="app.js?v={v}"', html)
    new_ver = json.dumps({"v": v}) + "\n"
    old_ver = ver_path.read_text(encoding="utf-8") if ver_path.exists() else ""
    out_of_date = new_html != html or new_ver != old_ver
    if not check:
        if new_html != html:
            html_path.write_text(new_html, encoding="utf-8", newline="\n")
        if new_ver != old_ver:
            ver_path.write_text(new_ver, encoding="utf-8", newline="\n")
    return v, out_of_date


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="only check; exit 1 if the stamp is out of date")
    args = ap.parse_args()
    v, out_of_date = stamp(check=args.check)
    if args.check:
        print(f"page version {v}: " + ("OUT OF DATE, run tools/stamp.py" if out_of_date else "up to date"))
        sys.exit(1 if out_of_date else 0)
    print(f"page version {v}" + (" (new)" if out_of_date else " (unchanged)"))


if __name__ == "__main__":
    main()
