# Tmidus / תמידות

A static, offline-first shnayim mikra v'echad targum reader. The Torah and Onkelos are included locally. Choose any of the 54 individual portions; check each of two readings and the targum separately, or complete a whole aliyah. The app saves progress, chosen portion, aliyah, reading position and cantillation preference in localStorage on the same browser and origin. The default is to hide cantillation while keeping vowels. Clearing browser/site storage removes progress. Data is not synced or backed up.

## Install on Android Chrome

1. Upload the entire contents of this directory, keeping the filenames together, to any static HTTPS host (such as GitHub Pages, Cloudflare Pages or Netlify). No backend or build step is needed. For a computer-only test use `python3 -m http.server 8000` and open `http://localhost:8000/`. A file:// URL does not allow a service worker and cannot install this PWA.
2. While online, open the HTTPS address in Android Chrome and wait for the offline-ready indicator (זמין לשימוש ללא רשת). Use Chrome's menu → Install app / Add to Home screen. Keep the tab open during the initial download; try airplane mode after installation to confirm.
3. Launch from the home screen. The first download requires the hosting step above; the ZIP alone is not directly installable. HTTPS and a stable URL are required for hosting on the phone. Chrome's installation wording varies by version.

No external requests, fonts or CDNs are used at runtime. The service worker precaches the entire application and data in one transaction. Future deployments should change the cache version in sw.js whenever files change. HTTP localhost is considered secure for local development; access over a LAN IP generally requires HTTPS.

## Text and boundaries

Downloaded 31 December 2026 from the Sefaria export: Hebrew merged JSON for Genesis, Exodus, Leviticus, Numbers and Deuteronomy, and Hebrew merged JSON for Onkelos Genesis through Onkelos Deuteronomy. The merged Torah metadata identifies *Miqra according to the Masorah* by Dovi, CC BY-SA: https://he.wikisource.org/wiki/User:Dovi/Miqra_according_to_the_Masorah . The merged Onkelos metadata identifies *Sifsei Chachomim Chumash, Metsudah Publications, 2009*, CC BY-NC: https://www.nli.org.il/he/books/NNL_ALEPH002691623 . Attribution is to those editions and Sefaria (https://www.sefaria.org/); see Sefaria's export at https://github.com/Sefaria/Sefaria-Export . The source's license metadata for the single-edition exports was checked. The Onkelos edition's noncommercial condition applies; commercial use requires separate rights review. These are different licenses; do not assume the bundle may be used commercially.

Aliyah divisions: Hebcal's `src/aliyot.json` from https://github.com/hebcal/hebcal-leyning , BSD 2-Clause; see LICENSE-HEBCAL.txt. Individual portion full-reading aliyot 1–7 are used, including the seven-part Vezot Haberakhah reading; communal customs and combined readings can differ. Maftir is excluded to avoid duplication. HTML presentation tags were removed and entities decoded; verse texts were not translated. Verses were arranged by Hebcal boundaries into data.json. Vowel and cantillation characters remain in the source data; the switch only removes U+0591–U+05AF for display. Unicode meteg U+05BD is retained as a vocalization mark.

There are 54 parshiyot and 5,846 distinct Torah verses with corresponding nonempty Onkelos, 5,846 aligned pairs in all; all five source books' chapter and verse counts match. This is a structural check, not a scholarly collation. The source edition's textual decisions and spelling are retained. No Rashi or English is bundled to keep the app focused and avoid additional edition/license and alignment work.

## Data format

`data.json` is an array of 54 objects `{id,name,english,book,aliyot}`. `aliyot` is an array of seven verse arrays, each verse `{c,v,h,t}` (chapter, verse, Hebrew, Targum). Replacement data must preserve this schema, 54 sequential IDs, seven nonempty aliyot per parsha, unique book/chapter/verse identifiers, and UTF-8 encoding. Bump the service-worker cache name after replacing it.

## Offline files

The service worker precaches `./`, `index.html`, `style.css`, `app.js`, `data.json`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `README.md`, and `LICENSE-HEBCAL.txt`; the worker itself is installed by the browser as a service worker script. All cache entries must succeed for installation to complete. An app update replaces the previous Tmidus cache on activation. No other service-worker caches are deleted.
