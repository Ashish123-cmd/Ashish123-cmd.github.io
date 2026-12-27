# Ashish Ranjan — Portfolio

A fast, dependency-free, single-page portfolio for **Ashish Ranjan** — Full Stack Engineer (Java · Go · React).
Built with plain HTML, CSS and vanilla JS: no build step, no framework, no external requests except the links you choose to click.

## Files

```
index.html          # the portfolio page
assets/styles.css   # all styles (design tokens at the top of the file)
assets/main.js      # scroll reveal, project filters, footer year
resume.html         # print-optimised résumé (A4, fits one page) → source of resume.pdf
resume.pdf          # generated from resume.html, linked from the page
og-image.png        # 1200×630 social preview (used by og:image / twitter:image)
```

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```powershell
npx serve .          # or: npx http-server .
```

## Deploy

**Cloudflare Pages** (matches your EnginOps setup): create a Pages project from this folder/repo,
build command empty, output directory `/`.

**GitHub Pages**: push the folder to a repo, then Settings → Pages → deploy from branch → `/ (root)`.

**Vercel / Netlify**: import the repo, framework preset "Other", no build command.

## Regenerate resume.pdf

`resume.pdf` is produced from `resume.html` with headless Chromium (Edge or Chrome):

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" `
  --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="$PWD\resume.pdf" "file:///$($PWD.Path.Replace('\','/'))/resume.html"
```

## Things you may want to personalise

- **EnginOps**: written from the actual repo — React 19 + Vite frontend (Cloudflare Pages),
  Spring Boot 4 API (Render), PostgreSQL (Neon). Both GitHub repos are private, so the card links
  only the live app; add repo links if you make them public. Note the Render free instance sleeps,
  so `/health` and the signup flow can return 503 until it wakes.
- **LinkedIn**: already set to `linkedin.com/in/ashish-ranjan-8825571a7`.
- **résumé**: `resume.html` / `resume.pdf` were assembled from the content on this page —
  tweak wording there and re-run the command above. It is tuned to fit a single A4 page;
  if you add lines, check the page count (a second page will appear once it overflows).
- **og:image**: `og-image.png` is included and referenced with a relative path. Once the site has a
  domain, switch both `og:image` and `twitter:image` to the absolute URL — some platforms ignore
  relative image paths.
