# Astro Guide for makorro.com

This is a quick guide to editing pages, adding new pages, previewing locally, and publishing updates to `makorro.com`.

---

## 1. Project Structure

```text
makorro.com/
├── public/                 # Static files copied as-is to the website root
│   ├── assets/makorro.png  # Available at /assets/makorro.png
│   ├── fonts/Pirah.ttf     # Available at /fonts/Pirah.ttf
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro  # Shared HTML <head>, <html lang="sd" dir="rtl">
│   ├── pages/                # Every .astro file here becomes a URL
│   │   ├── index.astro       # -> https://makorro.com/
│   │   ├── about.astro       # -> https://makorro.com/about
│   │   ├── projects.astro    # -> https://makorro.com/projects
│   │   └── social.astro      # -> https://makorro.com/social
│   └── styles/
│       └── global.css        # Fonts, colors (ball-pen blue/red), link underline offset
├── astro.config.mjs
└── package.json
```

---

## 2. How to Edit Existing Pages

Open any file inside `src/pages/` and edit the HTML/Sindhi text directly:

- **Home page:** `src/pages/index.astro` (logo + main links)
- **About page:** `src/pages/about.astro` (`مون بابت`)
- **Projects page:** `src/pages/projects.astro` (`پراجيڪٽس`) — add a new object to the `projects` array at the top of the file:
  ```js
  {
    title: 'نئون پراجيڪٽ',
    description: 'مختصر تعارف هتي لکو.',
    links: [
      { label: 'لنڪ ڏسو', href: 'https://example.com' },
    ],
  },
  ```
- **Social links page:** `src/pages/social.astro` (`سوشل ڳانڍاپا`) — replace placeholder URLs (`yourpage`, `923000000000`, `yourhandle`) with your real links.
- **Colors, font size, underline offset:** `src/styles/global.css`

---

## 3. How to Add a New Page

In Astro, **every `.astro` file inside `src/pages/` automatically becomes a route**:

1. Create a new file, for example `src/pages/blog.astro`:
   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   ---

   <BaseLayout title="بلاگ — makorro.com">
     <main class="page-wrap">
       <a href="/" class="back-link">← واپس</a>
       <h1>بلاگ</h1>
       <p>هتي منهنجا مضمون هوندا.</p>
     </main>
   </BaseLayout>
   ```
2. Link to it from `src/pages/index.astro`:
   ```html
   <a href="/blog">بلاگ</a>
   ```

---

## 4. How to Run, Build & Preview Locally

Run these commands in `/home/sajjad/makorro.com`:

- **Start local dev server (live reload as you edit):**
  ```bash
  npm run dev
  ```
  Then open the local URL printed in the terminal (usually `http://localhost:4321`).

- **Generate the static production site (outputs HTML/CSS into `dist/`):**
  ```bash
  npm run build
  ```

- **Preview the built `dist/` folder locally:**
  ```bash
  npm run preview
  ```

---

## 5. How to Publish Changes (GitHub → Vercel)

Vercel automatically rebuilds `makorro.com` whenever you push to `main`:

```bash
git add -A
git commit -m "Update site content"
git push origin main
```

Wait ~30–60 seconds and refresh `https://makorro.com`.
