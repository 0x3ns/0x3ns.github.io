# 0x3ns — Security Projects & Write-ups

Unified static portfolio and technical write-up archive for `0x3ns`, focused on **Offensive & Defensive Security** with a **Security Analyst (SOC)** orientation. Built with plain HTML, modern CSS, and Vanilla JS (ES Modules) — zero build step and ready for GitHub Pages (`0x3ns.github.io` or subpath).

## Structure

- `index.html` — Semantic 4-block landing page + slide-over project dossier drawer.
- `posts/windows-ad-basics.html` — Unified write-up page (template for future write-ups like TShark Challenge I & II).
- `img/winadbasics/` — Lab screenshots and diagrams for the Active Directory write-up.
- `css/styles.css` — Swiss-technical editorial styling shared across the landing page and write-up pages (Dark Graphite default + Light toggle, surgical amber accent, `1px` hairline grid).
- `js/data/profile.js` — Handle, contact links (`github`, `linkedin`, `email`), and SOC focus pillars.
- `js/data/projects.js` — Bilingual project & lab entries (newest first).
- `js/data/i18n.js` — Bilingual UI strings (`EN` / `PT-BR`, preserving technical terms in English).
- `js/app.js` — Landing page filtering, search (`/` shortcut), drawer deep-linking (`#project/<id>`), theme & language persistence.
- `js/article.js` — Write-up reading progress bar, sticky TOC active tracking, code copy buttons, and image zoom lightbox.

## Publishing the TShark Write-up (or Adding New Projects)

1. Copy `posts/windows-ad-basics.html` to `posts/tshark-challenge.html` and replace the article header, TOC, and prose sections (store screenshots in `img/tshark/`).
2. In `js/data/projects.js`, update the TShark entry:
   - set `status: 'published'`
   - set `links.writeup: './posts/tshark-challenge.html'`

## Configuring LinkedIn & Email

Edit `js/data/profile.js` and fill in `links.linkedin` and/or `links.email`. Empty strings are hidden automatically until configured.

## Local Preview

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
