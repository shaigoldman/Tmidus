# Tmidus — תמידות

A static, offline-first reader for שנים מקרא ואחד תרגום. Choose any of the 54 parshiyot; each aliyah appears as a continuous, justified text. The bottom button records one completed reading and moves to Mikra a second time, then Onkelos, then the next aliyah (after the seventh, the next parsha). The top toggle switches text without marking a reading complete. Arrows change aliyah without marking it complete. Completion marks, parsha, aliyah, reading step, scroll position, text size and trup preference are stored on this browser and origin. Clearing site data clears them; they are not synced.

Existing Tmidus v1 data is migrated on the same origin: the saved place and trup setting are kept, and a reading of an aliyah is considered complete if all its verses had that reading marked. Existing v1 data is not deleted. Switching modes or zooming preserves the approximate current verse position.

## Install / update

Upload all files to a static HTTPS host in the same directory; no build or backend is needed. Existing users must deploy to the same origin/path to keep their progress. Open the URL online once and wait for זמין ללא רשת; then use Android Chrome → Install app / Add to Home screen. Try airplane mode after the initial download. The ZIP is not installable directly from local storage: a hosted HTTPS URL is required. For a desktop test, run `python3 -m http.server 8000` in the folder and visit `http://localhost:8000/`. If updating an already installed app, open it online so Chrome can install the new service worker. A reload may be needed to pick up the updated files. Bump the service-worker cache name for future changes.

The service worker precaches `./`, `index.html`, `style.css`, `app.js`, `data.json`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`, `README.md`, and `LICENSE-HEBCAL.txt`. All must be available for install to succeed. There are no runtime CDN or external requests. The service-worker script is stored by the browser as part of its registration.

## Text and licensing

`data.json` is unchanged from the first Tmidus bundle and contains 54 parshiyot and 5,846 distinct nonempty Torah–Onkelos verse pairs. Source chapter/verse counts matched. This was a structural check, not an independent textual collation. Individual-portion full-reading aliyot 1–7 are used, without duplicated maftir. Communal customs and combined-reading divisions may differ.

Downloaded 31 December 2026 from [Sefaria's export](https://github.com/Sefaria/Sefaria-Export), Hebrew merged JSON for the five Torah books and Onkelos on each. The Torah edition is *Miqra according to the Masorah* by Dovi, CC BY-SA: https://he.wikisource.org/wiki/User:Dovi/Miqra_according_to_the_Masorah . Onkelos is *Sifsei Chachomim Chumash*, Metsudah Publications, 2009, CC BY-NC: https://www.nli.org.il/he/books/NNL_ALEPH002691623 . Attribution is to those editions and Sefaria. The noncommercial condition applies to the Onkelos version; commercial use requires separate rights review.

Aliyah boundaries: [Hebcal's aliyot.json](https://github.com/hebcal/hebcal-leyning), BSD 2-Clause; see LICENSE-HEBCAL.txt. Source HTML tags were stripped and entities decoded when data was assembled. The display-only trup toggle removes U+0591–U+05AF, retaining vowel points and meteg U+05BD. No Rashi or English is included.

Data schema: array of parsha objects `{id,name,english,book,aliyot}`; each of the seven aliyot is an array of `{c,v,h,t}` chapter, verse, Hebrew and Targum. IDs run from 1 through 54. Use UTF-8.
