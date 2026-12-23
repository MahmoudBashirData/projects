# Projects page — Mahmoud Bashir

A static portfolio page for data analysis projects. No build step, no framework, no dependencies.
Open `index.html` in a browser and it works.

Live target: `https://mahmoudbashirdata.github.io/projects/`

---

## File structure

```
index.html              the page shell
data/site.js            ALL content lives here (projects, videos, texts)
assets/css/style.css    design system
assets/js/app.js        renders data/site.js into the page
assets/img/             preview art, poster, favicon, social image
assets/video/demo.mp4   placeholder walkthrough clip
```

Everything you edit is in **`data/site.js`**. The layout reads it and builds the page.

---

## Add a project

Open `data/site.js` and copy one block inside `projects: [ ... ]`. Put the newest first.

```js
{
  id: "sales-dashboard",              // unique, no spaces
  title: "Sales Dashboard",
  tagline: "Dashboard",               // small label above the title
  description:
    "Two lines about the problem, what you did, and what came out of it.",
  category: "Analytics",              // becomes a filter chip
  stack: ["Power BI", "SQL"],
  image: "assets/img/art-superstore.svg",  // or a screenshot: "assets/img/my-shot.png"
  metric: { value: "12%", label: "cost cut" },   // optional, shown big
  metric2: { value: "3 wks", label: "delivery" }, // optional
  year: "2026",
  links: {
    github: "https://github.com/...",
    demo: "",       // live dashboard / app
    report: "",     // HTML or PDF report
    video: "",      // any video link
  },
  ar: {                                 // optional Arabic version
    title: "...",
    description: "...",
  },
},
```

Rules that matter:

- The **first** project renders as the wide featured row.
- `category` creates the filter chips automatically.
- `status: "in-progress"` renders the dimmed "in progress" style.
- `links.githubHidden: true` hides one button while keeping its URL. Currently set on HeartAI
  because that repo is private; delete the line when the repo is public.
- `active: false` keeps the entry in the file but does not render it. Use it to park a project
  without deleting it; flip it back to `true` (or delete the line) to show it again. The project
  counter only counts what is visible.
- Every link you leave as `""` is simply not shown.
- To use a screenshot instead of the generated chart art, drop the file in `assets/img/` and point `image` at it. Recommended size: 1600×900 or 1600×1000.

## Add a video

Copy a block in `videos: [ ... ]`:

```js
{
  id: "heartai-video",
  title: "HeartAI — model walkthrough",
  description: "One line about what the video shows.",
  provider: "youtube",          // "youtube" | "vimeo" | "file"
  src: "dQw4w9WgXcQ",           // the id after watch?v=
  poster: "assets/img/art-heartai.svg",
},
```

- **YouTube / Vimeo:** `src` is the video id only, not the full URL.
- **Local file:** `provider: "file"` and `src: "assets/video/my-clip.mp4"`.
- `assets/video/demo.mp4` is a placeholder clip. Replace it with your recording, or delete the
  demo block in `videos` once you add a real one.

Videos are lazy: the poster shows first, the player loads only when clicked. Keep clips under
~25 MB so the page stays fast on mobile.

## Change texts, links, colours

- Name, role, intro, email, GitHub, LinkedIn, skills: top of `data/site.js` under `owner`.
- Section labels (English + Arabic): `ui` in the same file.
- Colours and type: the `:root` block at the top of `assets/css/style.css`.
- The `portfolio` field in `owner` is empty; fill it with the main site URL and a
  "Main portfolio" button appears in the header, contact section and footer.

---

## Publish on GitHub Pages

1. Create a public repo named **`projects`** under `MahmoudBashirData`.
2. Upload everything in this folder to the root of that repo (drag and drop in the browser works).
3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** / **/ (root)** → Save.
4. Wait 1–2 minutes. The page is live at `https://mahmoudbashirdata.github.io/projects/`.

If you put the files in a repo named `MahmoudBashirData.github.io` instead, the page lands at
`https://mahmoudbashirdata.github.io/` with no path.

After that, the same link goes on the main portfolio, GitHub profile and LinkedIn
(Licensed → Website, and Featured → Add a link).

The page also has Open Graph tags and `assets/img/og-image.png`, so the LinkedIn post preview
shows a proper card instead of a bare link.

---

Three report entries (`Global Superstore 2016`, `Healthcare Dataset`, `HR Employee Attrition`)
are stored in `data/site.js` with `active: false`, so they do not appear on the page. Their
descriptions are written and ready; set `active: true` on any of them to bring the row back.

## Before you publish — two things to check

1. **HeartAI repo link.** `links.github` points at
   `github.com/MahmoudBashirData/heart-disease-prediction`, which currently returns 404
   because the repo is private. Make it public, or paste the new URL.
2. **The three reports.** `Global Superstore 2016`, `Healthcare Dataset` and `HR Employee
   Attrition` have no `report` link yet. Copy their HTML files into `assets/reports/` and set
   e.g. `report: "assets/reports/global-superstore-2016.html"`.

Also confirm the toolkit list in `owner.skills` and the About paragraph match what you want
recruiters to read.
