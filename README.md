# Abroad Aspirants

The website of the Abroad Aspirants WhatsApp community. Its job is to get students into the group.

Plain HTML, CSS and JavaScript, with no build step. One small Cloudflare Worker finds the visitor's city and runs the scholarship bot.

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | The flight: scroll from India to Egypt, Japan and Pune, then departures and the Hall of Fame |
| `fly.html` | Check-in, boarding pass, a flight to the chosen country, and its opportunities |
| `lore.html` | The Black Box: 87 moments from the group chat, in chapters |

Every page takes its header and footer from `index.html` when `tools/pages.py` runs.

## Where things are

| File | What it holds |
| --- | --- |
| `data.js` | People, chat lines, wins, reviews, team, deadlines |
| `lore-data.js` | Every lore entry, the chapters, and messages per day. `tools/lore.mjs` writes the page from it |
| `places.js` | Destinations and the cities people can fly from |
| `opps-open.js` | Opportunities shown in full, and the outline of the locked ones |
| `worker/opps.json` | All 460 opportunities, with names and links. Only the bot reads it |
| `worker/index.js` | The bot: its rules, daily limit and models |
| `worker/search.js` | Picks the opportunities that fit a question |
| `earth.js`, `stage.js`, `globe.js` | The 3D Earth, the home flight, the globe on the fly page |
| `site.js` | Menu, smooth scrolling, bot button, photo credits |

## Naming members

Members appear by initial until they agree to be named. When someone agrees, replace their initial in the `people` list in `data.js`. The change shows everywhere.

## Dates

Edit `deadlines` in `data.js` and `date` in the opportunity files. Check each date on the organiser's own page. The bot tells people to check the official page when no date is given.

## The bot

It runs on Cloudflare Workers AI and stops at 180 answers a day (`DAILY` in `worker/index.js`) to stay near the free allowance. After that it only searches the list. Chats are not stored by this site. Messages about self-harm get a fixed reply with a helpline, never one written by the model.

## Before going live

- The bot and the city lookup need Cloudflare. On another host the pages work, but the bot cannot answer and the city comes from the visitor's clock.
- `worker/opps.json` holds the names behind the locked cards. This repository is public, so the file is not in it. The bot does not build without it: ask the site's owner for a copy before deploying.
- `_headers` hides only the preview address from search engines. The real domain can be indexed.

## Preview

`npx wrangler deploy` publishes to the preview address and to abroadaspirant.in at the same time. Only the preview address is hidden from search engines (see `_headers`).

Photographs are from Wikimedia Commons, cropped and colour graded. Earth maps are by Solar System Scope, CC BY 4.0. Credits are in the footer.

## Security

There is no login, admin page, database, file upload or cookie, so there is nothing of that kind to break into. The one part that runs on a server is the bot.

- `_headers` sets the content security policy and the other security headers for every page. Scripts, styles and requests may only come from this site. `worker/index.js` sets its own for `/api/*`.
- `/api/ask` accepts JSON from this site only, up to 14,000 bytes, 8 questions a minute for one visitor, 30 for everyone, 40 a day for one visitor and 180 a day in total. The daily total is the spending cap.
- There are no API keys. The bot uses Cloudflare's own binding, so no key exists in the code or in the browser.

## Search

Every page except `index.html` is generated, and so is `sitemap.xml`. After any change to `opps-open.js`, `stories-data.js`, `lore-data.js`, `templates.js` or `index.html`, run `python ../tools/pages.py` from this folder. The date of a page in the sitemap only moves when its words change.

- `scholarships`, `high-school-programs`, `study-abroad-after-12th`, `templates` and `about` are plain pages that read without JavaScript. `lore` is written in full by `tools/lore.mjs`; its script only adds dragging, votes and the random entry. `stories` and `fly` carry their text in the HTML too, and the scripts redraw it.
- The dates in `study-abroad-after-12th` are for 2027 and were checked on 28 December 2026. Check them again each autumn. Remove the DAAD notice on `scholarships` when daad.de is back.
- `node ../tools/lore-test.mjs <address>` uses the lore page like a visitor. `node ../tools/smooth.mjs <address> home,lore 1440` counts late frames while scrolling.
- `node render.mjs shots.json` in `tools` draws the flight recorder and Mars pictures again.
- `node ../tools/seo.mjs <address>` checks titles, links, pictures and the sitemap. `node ../tools/links.mjs` opens every scholarship link.
- Do not add one near-identical page per country or lists of keywords. Google treats both as spam and can drop the whole site.

## Search engines

The site is live on https://abroadaspirant.in. `www` redirects there through a Cloudflare redirect rule, and a configuration rule keeps Cloudflare's analytics script out because the content security policy blocks it. `062f3c09197309d02d6bb8fd9cadc210.txt` proves ownership to IndexNow (Bing and others): keep it. After adding a page, update `sitemap.xml` with `tools/pages.py`; Google reads it through Search Console.
