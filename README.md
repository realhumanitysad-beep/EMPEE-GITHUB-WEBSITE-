# Empee Educational Services website

A single-page website built with HTML, CSS and vanilla JavaScript. No build step, no server and no paid services.

## Files

| File | What it holds |
|---|---|
| `index.html` | All page content and sections |
| `style.css` | Colours, typography, layout and animations |
| `script.js` | Your contact details, menu, tabs, FAQ, form and animations |
| `README.md` | This guide |

Icons and illustrations are built into `index.html`. Fonts load from Google Fonts (free); if they cannot load, the device's own fonts are used.

## Publish with GitHub Pages (works from an Android phone)

1. Sign in at github.com in your phone browser.
2. Create a new **public** repository, for example `empee-website`.
3. In the repository, choose **Add file → Upload files** (or the "uploading an existing file" link).
4. Select all four files, then tap **Commit changes**. Keep the file names exactly as they are.
5. Open **Settings → Pages**. If you cannot see it, turn on "Desktop site" in your browser menu.
6. Under **Build and deployment**, set Source to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
7. Wait a few minutes. Your site will be at `https://YOUR-USERNAME.github.io/empee-website/`.

To edit a file later, open it on GitHub, tap the pencil icon, make your change and commit.

## Add your details

Open `script.js` and fill in the `CONFIG` block at the top.

| Setting | Format |
|---|---|
| `email` | Your public email address |
| `whatsapp` | Country code then number, digits only. For a Nigerian number, use `234` and drop the first `0` |
| `phone`, `address`, `hours` | Text as you want it shown |
| `volunteerFormUrl` | Optional full link to a registration form, such as a Google Form |
| `social` | Full links beginning with `https://` |
| `projects` | Each project's `link`, `image` and `alt` (image description) |

Keep the quotation marks and commas. A missing one stops the page's interactive features from working.

If `volunteerFormUrl` is empty, the volunteer button takes visitors to the contact form.

Anything in this file is public. Never put passwords or API keys in it.

## Replace the placeholders in `index.html`

Search the file for `[` to find text waiting to be filled in: project names and descriptions, resource items, news updates, volunteer requirements and two FAQ answers.

**Draft wording.** The mission, vision and values are suggested text. Edit them, then delete each line containing `class="draft-tag"` once approved. Also check the service and volunteer descriptions match what EMPEE actually offers.

**Statistics.** Add a real figure to `data-count`. The "Figure to be added" note then disappears.

```html
<span class="stat-number" data-count="250" data-suffix="+">00</span>
```

The number above only shows the format. Use verified figures, and also replace `00` with your figure so it shows without JavaScript. To hide the whole band, delete the section with `class="stats"`.

**Resource downloads.** Upload the file to a folder called `resources`, then replace that item's whole "Request" link (`<a ...>...</a>`) with:

```html
<a class="btn btn-outline btn-small" href="resources/your-file.pdf" download>Download</a>
```

**News.** Copy a whole `<article class="news-card ...">...</article>` block. Set `data-category` to `announcement`, `education` or `organisation`. Keep `news-feature` on one article only.

## Project screenshots

1. On GitHub choose **Add file → Create new file**, name it `images/readme.txt`, type any word and commit. This creates the folder.
2. Open the `images` folder and upload your screenshots.
3. Set the path in `CONFIG`, for example `image: "images/project1.webp"`.

For fast loading, use WebP or JPG, about 800 × 460 pixels, under 150 KB each. File names are case-sensitive. If a path is wrong, the placeholder stays visible.

## How the contact form works

The website has no backend, so it cannot send or store messages. The form opens WhatsApp or the visitor's email app with the message filled in, and the visitor presses send there. Visitors can also copy the message.

## After publishing

Add these lines inside `<head>` in `index.html`, using your real address:

```html
<link rel="canonical" href="https://YOUR-USERNAME.github.io/empee-website/">
<meta property="og:url" content="https://YOUR-USERNAME.github.io/empee-website/">
```

## Launch checklist

- [ ] Contact details and social links added
- [ ] All `[ ]` placeholders replaced or removed
- [ ] Mission, vision, values and service descriptions approved
- [ ] Statistics filled with verified figures, or the band removed
- [ ] WhatsApp, email, volunteer and project buttons tested on a phone
