# Tmidus — תמידות v3

An offline-first reader for שנים מקרא ואחד תרגום. The whole selected parsha is loaded at once: scroll continuously through all seven aliyot. The center verse is highlighted and saved as you scroll. On reopening, its exact chapter and verse, the chosen parsha and mode, zoom and trup preference are restored on the same browser and origin. Changing modes preserves the verse reference. The sticky bottom selector jumps between aliyot. The aliyah selector, parsha selector, weekly shortcut, and scrolling never change the chosen חומש / אונקלוס / רש״י mode; only the segmented toggle changes it.

Optional progress: in settings, mark the current aliyah in the current mode. Marking חומש once or twice records each Mikra; אונקלוס and רש״י are recorded individually. Reading and scrolling do not depend on marking. Existing v2 progress, mode and verse are migrated on the same origin; v1 progress is also migrated. Browser storage is local, not synced or backed up, and clearing site data deletes progress.

The dropdown is grouped by sefer. The weekly badge and shortcut use the upcoming Saturday in the device's local time zone and the diaspora schedule. On a combined week both portions are marked, and the shortcut opens the first; select the second from the dropdown. On a festival Shabbat with no regular parsha the shortcut is disabled. The offline calendar does not use location, sunset, or Israel scheduling.

## Install or update

Upload all the contents of this folder to a static HTTPS host; no server backend, build step, or runtime internet service is needed. To keep existing progress, deploy to the same origin and path. Open online once and allow the initial files to download, then use Android Chrome → Install app / Add to Home screen. The downloaded ZIP itself cannot be installed directly from file storage; a secure origin is required. For desktop development run `python3 -m http.server 8000` here and open `http://localhost:8000/`. Existing installed users should open online to download the new service worker; a reload may be needed. Increment the cache version when changing files.

The service worker precaches `./`, `index.html`, `style.css`, `app.js`, `data.json`, `rashi.json`, `calendar.js`, `calendar-source.zip`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`, `README.md`, `LICENSE-HEBCAL.txt`, `LICENSE-HEBCAL-core.txt`, `LICENSE-HEBCAL-hdate.txt`, `LICENSE-HEBCAL-noaa.txt`, and `LICENSE-QUICK-LRU.txt`. The browser maintains the worker script as part of its registration. All listed paths must succeed for offline installation.

## Texts, calendar, and licenses

`data.json` is unchanged from the original bundle: 54 parshiyot, 5,846 distinct nonempty Torah–Onkelos pairs, seven aliyot per individual parsha. Chapter/verse counts were structurally checked, not independently textually collated. Individual-portion full-reading aliyot 1–7 are used, without duplicated maftir. Customs and combined-reading divisions may differ.

The Torah and Onkelos are from [Sefaria's export](https://github.com/Sefaria/Sefaria-Export): *Miqra according to the Masorah* by Dovi, CC BY-SA (https://he.wikisource.org/wiki/User:Dovi/Miqra_according_to_the_Masorah), and *Sifsei Chachomim Chumash*, Metsudah Publications, 2009, CC BY-NC (https://www.nli.org.il/he/books/NNL_ALEPH002691623). Attribution is to those editions and Sefaria. Onkelos is noncommercial; commercial use requires separate rights review.

Rashi is the Hebrew *Rashi Chumash, Metsudah Publications, 2009*, obtained as five named-version JSON files from the same Sefaria export on 31 December 2026. Each names CC BY and https://www.nli.org.il/he/books/NNL_ALEPH002691623 as its source. Comments belonging to a verse are joined in order, source HTML tags removed, and HTML entities decoded. Of 5,846 Torah verse positions, 3,900 have nonempty commentary in this version and 1,946 have no commentary; those positions are labeled אין פירוש לפסוק זה. This count checks presence, not accuracy or edition completeness. Torah and Onkelos retained their earlier data and formatting transformations.

Aliyah boundaries: [Hebcal's aliyot.json](https://github.com/hebcal/hebcal-leyning), BSD 2-Clause, `LICENSE-HEBCAL.txt`. The offline weekly schedule is a bundled, minified version of `@hebcal/core` 7.0.1 and dependencies; core and hdate are GPL-2.0-or-later, noaa is LGPL-2.1, and quick-lru is MIT. Applicable notices are in the `LICENSE-HEBCAL-*` and `LICENSE-QUICK-LRU.txt` files. Corresponding source modules, source maps, entry point and rebuild command are included in `calendar-source.zip`. No network lookup is used at runtime.

Trup display removes U+0591–U+05AF only from the Torah text when disabled, leaving vowel points and meteg U+05BD. The source data is never altered by the display switch. All text is UTF-8.
