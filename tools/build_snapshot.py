"""Builds data/snapshot.json for the Rippey Goods HQ site: summary, marketing, shops, posts, launch dates,
inventory, resell numbers and trends. The idea board (data/ideas.json) is the owner's; this never touches it.

The post list comes from the post schedule (pin_schedule/SCHEDULE.md in the product-engine folder on the PC that
runs this), so pass that folder:

    python tools/build_snapshot.py --engine <engine folder>

When things change: edit the numbers below (and tools/trends.json), bump UPDATED, run this, commit and push.
"""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

UPDATED = "2026-12-01T14:00"           # Arizona time of this data
VERIFIED_UNTIL = "2026-12-01T12:00"    # posts at or before this showed as published

MONTHS = {m: i for i, m in enumerate(
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], start=1)}

# ---------------------------------------------------------------- holidays and to-dos
EXTRAS = [
    {"date": "2026-12-07", "type": "task", "title": "Read 7-day post results"},
    {"date": "2026-12-12", "type": "task", "title": "Etsy Ads test (needs your yes)"},
    {"date": "2026-12-25", "type": "holiday", "title": "Christmas"},
    {"date": "2027-01", "type": "task", "title": "TeePublic sign-up"},
    {"date": "2027-02-01", "type": "task", "title": "20 free posts open up"},
    {"date": "2027-02-13", "type": "holiday", "title": "Galentine's Day"},
    {"date": "2027-02-14", "type": "holiday", "title": "Valentine's Day"},
    {"date": "2027-02-15", "type": "task", "title": "Decide on TikTok Shop"},
    {"date": "2027-03-28", "type": "holiday", "title": "Easter"},
    {"date": "2027-05-03", "type": "holiday", "title": "Teacher Appreciation Week"},
    {"date": "2027-05-06", "type": "holiday", "title": "Nurses Week"},
    {"date": "2027-05-09", "type": "holiday", "title": "Mother's Day"},
    {"date": "2027-06-20", "type": "holiday", "title": "Father's Day"},
]

# ---------------------------------------------------------------- links
# Every card on the page opens its link in a new tab (https only). Accounts we have open the account; channels
# we haven't joined yet open the sign-up or seller page. When a sign-up happens, swap in the new account's page.
LINKS = {
    "pinterest": "https://www.pinterest.com/CozyRippey/",
    "instagram": "https://www.instagram.com/cozyrippey/",
    "tiktok": "https://www.tiktok.com/@cozyrippey",
    "etsy": "https://www.etsy.com/shop/RippeyGoods",
    "kdp": "https://kdp.amazon.com/en_US/bookshelf",
    "merch": "https://merch.amazon.com/",
    "redbubble": "https://www.redbubble.com/signup",
    "zazzle": "https://www.zazzle.com/sell",
    "tiktokshop": "https://seller-us.tiktok.com/",
    "teepublic": "https://www.teepublic.com/",
    "ebay": "https://www.ebay.com/sl/sell",
    "metricool": "https://app.metricool.com/",
    "etsy_listings": "https://www.etsy.com/your/shops/me/tools/listings",
}

# ---------------------------------------------------------------- channels
CHANNELS = [
    # marketing: post counts come from the events on the page
    {"id": "pinterest", "kind": "market", "order": 1, "name": "Pinterest", "handle": "CozyRippey",
     "status": "live", "statusText": "Posting daily", "boards": 3},
    {"id": "instagram", "kind": "market", "order": 2, "name": "Instagram", "handle": "cozyrippey",
     "status": "testing", "statusText": "First test out"},
    {"id": "tiktok", "kind": "market", "order": 3, "name": "TikTok", "handle": "cozyrippey",
     "status": "testing", "statusText": "First test out"},
    # selling
    {"id": "etsy", "kind": "sell", "order": 1, "name": "Etsy", "status": "open", "statusText": "Open",
     "lines": ["41 listings", "0 sales yet"]},
    {"id": "kdp", "kind": "sell", "order": 2, "name": "Amazon Books", "status": "open", "statusText": "Open",
     "lines": ["1 book live", "1 in review"]},
    {"id": "merch", "kind": "sell", "order": 3, "name": "Amazon Merch", "status": "waiting",
     "statusText": "Applying", "lines": ["You check status"]},
    {"id": "redbubble", "kind": "sell", "order": 4, "name": "Redbubble", "status": "todo",
     "statusText": "Sign up", "lines": ["Free"]},
    {"id": "zazzle", "kind": "sell", "order": 5, "name": "Zazzle", "status": "todo",
     "statusText": "Sign up", "lines": ["Free"]},
    {"id": "tiktokshop", "kind": "sell", "order": 6, "name": "TikTok Shop", "status": "planned",
     "statusText": "Planned", "lines": ["Decide Feb-Mar"]},
    {"id": "teepublic", "kind": "sell", "order": 7, "name": "TeePublic", "status": "planned",
     "statusText": "Planned", "lines": ["January"]},
    {"id": "ebay", "kind": "sell", "order": 8, "name": "eBay", "status": "planned",
     "statusText": "Planned", "lines": ["Spring"]},
]
for _c in CHANNELS:
    _c["url"] = LINKS[_c["id"]]

# ---------------------------------------------------------------- hq documents
SUMMARY = {
    "updated": UPDATED,
    "waiting": [
        {"t": "Check Amazon Merch status", "icon": "merch", "url": LINKS["merch"]},
        {"t": "Sign up for Redbubble", "icon": "redbubble", "url": LINKS["redbubble"]},
        {"t": "Sign up for Zazzle", "icon": "zazzle", "url": LINKS["zazzle"]},
        {"t": "Budget planner: $0.20 to list", "icon": "etsy", "url": LINKS["etsy_listings"]},
    ],
}
MARKETING = {"tool": "Metricool", "cap": 20, "plan": "Free plan", "url": LINKS["metricool"]}
INVENTORY = {
    "asOf": "2026-12-01",
    "items": [
        {"type": "tee", "label": "Tees", "n": 9},
        {"type": "sweatshirt", "label": "Sweatshirts", "n": 9},
        {"type": "mug", "label": "Mugs", "n": 9},
        {"type": "tote", "label": "Totes", "n": 7},
        {"type": "hoodie", "label": "Hoodies", "n": 5},
        {"type": "card", "label": "Cards", "n": 1},
        {"type": "printable", "label": "Printables", "n": 1},
        {"type": "book", "label": "Books", "n": 2},
    ],
    "results": {"views": 2, "favorites": 0, "sales": 0},
}
RESELL = {
    "asOf": "2026-12-01",
    "total": 109,
    "worth": 0,
    "parts": [
        {"key": "rejected", "label": "Didn't pay", "n": 57},
        {"key": "blocked", "label": "Blocked", "n": 20},
        {"key": "sourcing", "label": "Need a supplier", "n": 17},
        {"key": "verify", "label": "Need your check", "n": 13},
        {"key": "screened", "label": "Screened out", "n": 2},
    ],
    "next": "Supplier account",
}


def short_title(title, board):
    t = title.strip()
    if "Coloring" in board or "Coloring Page" in t:
        after = t.split(":", 1)[1].strip() if ":" in t else t
        return "Tiny Paws: " + after
    if ":" in t:
        t = t.split(":", 1)[1].strip()
    t = t.split(",", 1)[0].strip()
    for prefix in ("Cute ", "Kawaii ", "Cozy "):
        if t.startswith(prefix):
            t = t[len(prefix):]
    t = t.replace(" (4 pictures)", "")
    if t.lower().startswith("from blank page"):
        t = "Blank page to cozy colors"
    if len(t) > 36:  # cut at a word boundary, never mid-word
        t = t[:37].rsplit(" ", 1)[0]
    return t


def parse_when(when):
    # "Sat Nov 28, 12 PM" -> 2026-11-28, 12:00 (Nov/Dec are 2026, Jan-Oct are 2027)
    m = re.match(r"\w{3} (\w{3}) (\d{1,2}), (\d{1,2}) (AM|PM)", when.strip())
    mon, day, hour, ampm = m.group(1), int(m.group(2)), int(m.group(3)), m.group(4)
    month = MONTHS[mon]
    year = 2026 if month >= 11 else 2027
    if ampm == "PM" and hour != 12:
        hour += 12
    if ampm == "AM" and hour == 12:
        hour = 0
    return f"{year:04d}-{month:02d}-{day:02d}", f"{hour:02d}:00"


def read_posts(schedule):
    posts = []
    for line in schedule.read_text(encoding="utf-8").splitlines():
        if not line.startswith("| ") or "AM |" not in line and "PM |" not in line:
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 4 or cells[0].startswith("When"):
            continue
        when, pin_id, board, title_cell = cells[0], cells[1], cells[2], cells[3]
        link = re.match(r"\[(.*)\]\((.*)\)", title_cell)
        title = link.group(1) if link else title_cell
        date, time = parse_when(when)
        net = "instagram" if "Instagram" in board else "tiktok" if "TikTok" in board else "pinterest"
        status = "posted" if f"{date}T{time}" <= VERIFIED_UNTIL else "scheduled"
        posts.append({"date": date, "time": time, "type": net, "title": short_title(title, board),
                      "ref": pin_id, "status": status})
    return posts


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--engine", required=True, help="product-engine folder that holds pin_schedule/SCHEDULE.md")
    args = ap.parse_args()

    posts = read_posts(Path(args.engine) / "pin_schedule" / "SCHEDULE.md")
    by_month = {}
    for item in posts + EXTRAS:
        by_month.setdefault(item["date"][:7], []).append(item)
    for items in by_month.values():
        items.sort(key=lambda x: (x["date"], x.get("time", "")))

    trends = json.loads((ROOT / "tools" / "trends.json").read_text(encoding="utf-8"))
    snapshot = {
        "channels": {c["id"]: {k: v for k, v in c.items() if k != "id"} for c in CHANNELS},
        "events": {month: {"month": month, "items": items} for month, items in by_month.items()},
        "hq": {"summary": SUMMARY, "marketing": MARKETING, "inventory": INVENTORY, "resell": RESELL, "trends": trends},
    }
    out = ROOT / "data" / "snapshot.json"
    out.write_text(json.dumps(snapshot, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8", newline="\n")
    print(f"wrote {out.relative_to(ROOT)}: {len(posts)} posts ({sum(p['status'] == 'posted' for p in posts)} posted), "
          f"{len(by_month)} months, {len(CHANNELS)} channels")

    from stamp import stamp  # tools/stamp.py: keeps the page version current so open pages reload
    v, changed = stamp()
    print(f"page version {v}" + (" (new)" if changed else " (unchanged)"))


if __name__ == "__main__":
    main()
