# Towards Participatory Dataset Development · CHI 2027 workshop website

Live site: `https://participatorydatasetschi2027.github.io/` (once GitHub Pages is on; see the end of this file).

This is a plain HTML/CSS/JavaScript site with **no build step**. You can edit it entirely in the GitHub website. You don't need to install anything or know how to code.

---

## The one file you edit: `config.js`

Every word on the site comes from **`config.js`**. Unless you want to change the design, you never need to open any other file.

### Editing on github.com (easiest)

1. Open the repository on GitHub and click **`config.js`**.
2. Click the **pencil icon** (Edit this file) at the top right.
3. Make your change.
4. Click **Commit changes…**, write a short note (for example "Add submission form link"), and click **Commit changes** again.
5. Wait 1–2 minutes, then refresh the live site. You may need a hard refresh: Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac.

### Rules that keep the file working

`config.js` is JavaScript, so a missing comma or quote can blank the page. Follow these rules:

- **Text goes inside double quotes:** `title: "My title",`
- **Every item in a list ends with a comma**, except that a trailing comma after the last item is also fine.
- **Don't type a straight double quote `"` inside text.** Use curly quotes `“ ”` instead, or write `\"`. Apostrophes are fine, and curly ones (`’`) look nicest.
- **Lines starting with `//` are comments.** They're ignored, so you can use them to keep examples.
- **Simple HTML is allowed in text:** `<a href="https://…">link</a>`, `<strong>bold</strong>`, `<em>italic</em>`.
- **Copy an existing entry** when you add a new one, then change its text. That's the safest way to get the format right.

### If the page goes blank after an edit

You most likely have a typo in `config.js`. Open the file's **History** on GitHub to see your last change, and look for a missing comma, quote or bracket near it. You can also open the live site, press F12, and check the **Console** tab: it names the line with the problem. If you're stuck, revert the commit (History → your commit → "…" → Revert).

---

## Recipes

| I want to… | In `config.js`, change… |
|---|---|
| Fill in the workshop day | `dateText`, plus the last item in `dates.items` |
| Update the workshop paper PDF | Upload the new PDF to the `papers/` folder named exactly `workshop-proposal.pdf` (it replaces the old one) |
| Add the submission form link | `call.submitUrl: "https://…"` |
| Set the contact email | `contact.email` |
| Extend a deadline | Put the old date in `was` and the new one in `date`: `{ label: "Submissions due", date: "2027-01-22", was: "2027-01-15" }`. The old date shows struck through. |
| Add exact schedule times | Replace `"45 min"` with `"09:00"` (and so on) in `schedule.items` |
| Change an organizer photo | Each organizer already has a placeholder image in `assets/img/organizers/` (e.g. `riya-sinha.jpg`). Upload a real photo **with exactly the same file name** to replace it. No change to `config.js` is needed. |
| Add a photo for a new organizer or speaker | Upload the image to `assets/img/organizers/` (see below), then set `photo: "assets/img/organizers/their-name.jpg"` on that person |
| Link an organizer's homepage | `url: "https://…"` on that person |
| Add an invited speaker | Add a person to `speakers.people`. The section appears automatically. |
| List program committee members | Add `{ name: "…", affiliation: "…" }` to `committee.people` |
| Post accepted papers | Upload the PDFs to a `papers/` folder, then add `{ title: "…", authors: "…", url: "papers/file.pdf" }` to `papers.items` |
| Add a mailing list or Discord link | Add `{ label: "Discord", url: "https://…" }` to `contact.links` |
| Hide a section | Set its line in `sections` to `false`, e.g. `faq: false,` (or empty its list) |
| Rename a menu item | Change its label in `sections` |
| Reorder sections | Reorder the lines in `sections` |
| Change the colours | `theme.primary` (purple: headings, menu bar), `theme.accent` (gold: buttons, highlights), `theme.soft` (banner and key-dates box background) |
| Change the banner picture | Upload a picture (1600px+ wide) to `assets/img/`, set `heroImage: "assets/img/your-picture.jpg"`, and update `heroCredit`. It shows on the right of the title and fades into the page. The current image is CC BY 4.0 from Better Images of AI, so keep its credit line while you use it. |
| Show a different part of the banner picture | `heroPosition`, e.g. `"center top"`, `"center 30%"` or `"left center"` |
| Change the key dates | Edit `dates.items`. They appear in the box beside the call for participation. To also show a full Dates section, set `dates: "Dates"` in `sections`. |
| Add a picture to an example dataset | Upload it to `assets/img/datasets/`, then set `image: "assets/img/datasets/name.jpg"` and `credit: "…"` on that dataset. Only use images you have permission to use. |
| Add a link to an example dataset | Add `{ label: "…", url: "https://…" }` to that dataset's `links` |
| Remove the yellow highlights | Set `highlightPlaceholders: false` once nothing in `[square brackets]` is left |

**Dates:** write them as `"2027-02-25"` (year-month-day). The site formats them as "Thu, February 25, 2027" and greys them out once they've passed. Any other text, like `"[TBA]"`, is shown exactly as written.

**Placeholders:** anything in `[square brackets]` is highlighted in yellow on the site so nobody forgets it.

### Uploading images or PDFs

1. In the repository, open the `assets/img/organizers` folder (for photos) (or create a `papers` folder: **Add file → Create new file**, then type `papers/README.md`).
2. Click **Add file → Upload files**, drag the files in, and commit.
3. Use simple lowercase file names without spaces: `riya-sinha.jpg`, not `Riya Sinha (1).JPG`. Names are case-sensitive, and `.jpg` is not the same as `.jpeg` or `.png`. Square photos around 400×400 px work best; other shapes are cropped to a circle from the center.
4. Uploading a file with the same name as an existing one replaces it. Refresh with Ctrl+Shift+R / Cmd+Shift+R to see the new photo.

---

## Giving co-organizers edit access

Repository **Settings → Collaborators → Add people**, then enter their GitHub username or email. Once they accept the invite, they can edit `config.js` as described above.

---

## Previewing changes on your own computer (optional)

Download the repository (**Code → Download ZIP**), unzip it, and open `index.html` in a browser. Edit `config.js` in any text editor and refresh the page to see the change. When it looks right, upload the changed file to GitHub.

---

## If a change doesn't show up

Browsers keep copies of the site's files for about 10 minutes. Do a hard refresh (Ctrl+Shift+R / Cmd+Shift+R), or open the site in a private window.

If you edit `assets/style.css` or `assets/main.js`, also bump the number after `?v=` for that file in `index.html` (e.g. `?v=3` → `?v=4`). That forces every visitor's browser to load the new version.

---

## Files

```
index.html        page skeleton (rarely needs editing)
config.js         ALL workshop content  ← edit this
assets/style.css  design: colours, fonts, spacing
assets/main.js    turns config.js into the page (no need to edit)
assets/img/banner-digital-nomads.jpg  banner image (Yutong Liu & Digit / Better Images of AI, CC BY 4.0)
assets/img/organizers/  organizer photos (placeholders until replaced)
papers/           workshop paper PDF (and accepted papers later)
.nojekyll         tells GitHub Pages to serve the files as they are
```

---

## Setting up GitHub Pages (one time)

1. Create a **public** repository named **`participatorydatasetschi2027.github.io`** under the `participatorydatasetschi2027` account.
2. Upload all of these files (including the `assets` folder) to the repository's main branch.
3. Go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**, and click **Save**.
4. After 1–2 minutes the site is live at `https://participatorydatasetschi2027.github.io/`. You can watch progress in the **Actions** tab.
