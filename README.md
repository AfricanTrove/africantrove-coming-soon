# AfricanTrove Coming Soon

The coming-soon page live at **https://africantrove.com**.

Design: Irene (Figma "AfricanTrove Build", Web View and Mobile View). Built by Dave Fraley with Claude.

## What's here

| Path | What it is |
|---|---|
| `index.html` | The page |
| `styles.css` | All styling |
| `main.js` | Slider, menus, forms. Settings (form endpoint, WhatsApp number, social links) are in the `CONFIG` block at the top |
| `images/`, `fonts/` | Images and the Manrope font |
| `docs/signup-script.gs` | Google Apps Script that receives sign-ups into the "AfricanTrove Sign-ups" Google Sheet |
| `docs/htaccess-snippet.txt` | The rule in `public_html/.htaccess` that shows this page at africantrove.com/ |

## How it's served

The files live in `public_html/coming-soon/` on the FastComet server. A rule at the top of `public_html/.htaccess` shows `coming-soon/index.html` at the site root, while WordPress keeps running underneath (admin login at `/manageit` still works). Delete that rule to bring back the WordPress homepage.

## Sign-up forms

All three forms (Founding Vendor, Investors & Partners, Launch Updates) post to a Google Apps Script web app, which adds a row to the **Sign-ups** tab of the "AfricanTrove Sign-ups" sheet (africantrove.com@gmail.com). Columns match HubSpot's contact import.

## Updating the live site

1. Change the files and commit with a new version number.
2. In `index.html`, bump the version comment and the `?v=` number on `styles.css` and `main.js`, so browsers and Cloudflare fetch the new files.
3. Upload the changed files to `public_html/coming-soon/` (or `git pull` there once the server is linked to this repo).

## Versions

- **v1.0.0** (Dec 18, 2026): first public version. Forms send to Google Sheet.
- **v1.0.1** (Dec 19, 2026): mobile fix for phones set to larger text.
- **v1.0.2** (Dec 19, 2026): Irene's review: a button per audience on each slide, a single Join the Movement button before the footer, no more page jumping.
- **v1.0.3** (Dec 19, 2026): Google and social-media preview tags, share image, canonical address.
