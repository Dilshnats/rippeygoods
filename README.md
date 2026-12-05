# Cozy Rippey HQ

The Cozy Rippey business board (Etsy shop: RippeyGoods): marketing, shops, launch calendar, trends, idea garden and resell check.

**Live:** https://dilshnats.github.io/rippeygoods/

- `index.html` and `app.js` are the page.
- `data/snapshot.json` holds everything except the ideas. `tools/build_snapshot.py` rebuilds it.
- `version.json` holds the page version. Open pages reload themselves when it changes. Run `python tools/stamp.py` after changing `index.html` or `app.js`.
- `data/ideas.json` is the idea board. The owner edits it on the page after unlocking with a GitHub key: a fine-grained key for this repository only, with Contents set to read and write.
