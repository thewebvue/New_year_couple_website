# Our 2026: master template

One website, many couples. Plain HTML, CSS and JavaScript. No build step, no framework, no database.

```
index.html          page shell (never edited per customer)
css/styles.css      design system + 3 themes (bloom, ocean, twilight)
js/app.js           builds every chapter from the data file
data/couple.js      THE ONLY FILE YOU EDIT PER COUPLE
assets/photos       their photos
assets/videos       their clips
assets/audio        their songs
tools/serve.js      local preview server
```

## Preview on your computer

```powershell
node tools/serve.js
```

Open http://localhost:8123. Add `?theme=ocean` or `?theme=twilight` to the address to compare themes.

## Make a new couple's site (about 60 to 90 minutes)

1. Copy the whole folder and name it after the couple, e.g. `riya-and-kabir-2026`.
2. Open `data/couple.js`. Replace names, dates, memories, places, messages. Every list is optional: delete a list and that chapter disappears.
3. Compress their photos and put them in `assets/photos`. Reference them like `"assets/photos/beach-1.jpg"`. A `null` shows a placeholder.
4. Set `site.demo` to `false` (hides the theme switcher). Choose `site.theme`.
5. Optional: set `site.passcode` for a soft lock.
6. Preview, test on a phone, deploy.

Every number on the Recap chapter is counted from the lists, so it can never be invented.

## Media rules (keeps it fast on WhatsApp and Instagram traffic)

| Type | Target |
|---|---|
| Photos | JPG or WebP, 1600 px long side, under 400 KB |
| Cover image | 2000 px wide, under 500 KB |
| Videos | MP4 H.264, 720p, 25 MB or less, 15 to 45 seconds |
| Audio | MP3, 128 to 192 kbps, only songs the couple has the rights to |

If a file path is wrong, the page shows the placeholder instead of a broken image.

## Deploy

Any static host works: Cloudflare Pages, Netlify, Vercel or GitHub Pages. Upload the folder. Use a hard-to-guess URL such as `thewebvue.com/s/riya-kabir-x7q2m9`. The page has `noindex`, so search engines will not list it.

The passcode is a polite lock, not real security. For sensitive content, use the host's password protection (Cloudflare Access or Netlify password protection).

## Music

Nothing plays until the visitor presses play. If a song has no `src`, a soft built-in ambient demo plays instead, which is handy for sales demos. Always use music the customer owns or licenses.
