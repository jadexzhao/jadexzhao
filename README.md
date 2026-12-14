# Jade Zhao

**Live site:** [jadexzhao.github.io/jadexzhao](https://jadexzhao.github.io/jadexzhao/)

Informatics student at Indiana University (Luddy). Digital Humans, Serve IT accessibility case studies, Hudson & Holland, portfolio PDF, LinkedIn, and GitHub.

## Site map

Navigation is Work, About, and Résumé. Serve IT is inside Work, not its own tab.

- [Work](https://jadexzhao.github.io/jadexzhao/)
- [About](https://jadexzhao.github.io/jadexzhao/about.html)
- [Résumé (PDF)](https://jadexzhao.github.io/jadexzhao/portfolio.pdf)
- [Digital Humans ethics note (XiaoHui)](https://jadexzhao.github.io/jadexzhao/digital-humans.html)
- [Hudson & Holland (HHSP)](https://jadexzhao.github.io/jadexzhao/hhsp.html)
- [Serve IT (case study landing, linked from Work)](https://jadexzhao.github.io/jadexzhao/serve-it.html)
  - [Town of Nashville ACC](https://jadexzhao.github.io/jadexzhao/nashville-acc.html)
  - [Middle Way House ACC](https://jadexzhao.github.io/jadexzhao/middle-way-house.html)
  - [City of Bloomington ACC](https://jadexzhao.github.io/jadexzhao/bloomington.html)
- [CSCI-C 200 notes](https://jadexzhao.github.io/jadexzhao/c200.html) (placeholder until notebook photos)
- [LinkedIn](https://www.linkedin.com/in/zhao-langxi/)
- [GitHub](https://github.com/jadexzhao)
- [Matcha x Moxie](https://matchaxmoxie.github.io/matchaxmoxie/)
- [Zhao Langxi](https://zhao-langxi.github.io/zhao-langxi/)

## Portfolio metadata (maintain this)

Treat `<head>` as the first impression when someone shares or searches the site. Unique titles and descriptions, proper social cards, and Person schema are what separate an intentional portfolio from a loose folder of pages.

### Every HTML page

- Unique `<title>`: name + role + strongest signal (aim under ~60 characters)
- Unique meta description: about 150 to 160 characters, clear value, no keyword stuffing
- Absolute canonical URL
- `robots` `index, follow, max-image-preview:large` when the page should be indexed
- Shared `theme-color` `#990000`, favicons, and `site.webmanifest`

### Open Graph + Twitter / X

- Absolute HTTPS `og:image` (this site uses `og.png` at 1200 × 630)
- Include `og:image:width`, `og:image:height`, and `og:image:alt`
- Matching `twitter:card` = `summary_large_image` plus title, description, image, alt
- Never reuse the same title or description across pages; ACC pages keep specific case titles

### Person schema (homepage only)

- One `@type: Person` JSON-LD block on the home page
- Include name, jobTitle, image, url, alumniOf (IU Bloomington), knowsAbout, and `sameAs` (LinkedIn + GitHub)
- Do not duplicate the Person block on every page

### After head changes

- Confirm social previews with LinkedIn Post Inspector / Facebook Sharing Debugger / X Card Validator when something important changes
- Keep `sitemap.xml` and `robots.txt` in sync when adding public pages
