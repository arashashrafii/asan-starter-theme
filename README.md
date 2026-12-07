# AsanStarter v1.0.0

![AsanStarter preview](preview.png)

Official bilingual (**English / Persian**) Starter and default [Hugo](https://gohugo.io/) theme for **Asan Studio**, implementing **[Studio Theme Contract v1](https://github.com/arashashrafii/asan-studio-v2/blob/main/docs/THEME_CONTRACT_V1.md)** and following the standard **[Hugo Directory Structure](https://gohugo.io/getting-started/directory-structure/)**.

- **Repository**: https://github.com/arashashrafii/asan-theme-atelier
- **Theme Contract**: https://github.com/arashashrafii/asan-studio-v2/blob/main/docs/THEME_CONTRACT_V1.md
- **Hugo Directory Spec**: https://gohugo.io/getting-started/directory-structure/
- **License**: MIT — Copyright (c) 2026 Arash Ashrafi. See [LICENSE](LICENSE).

---

## Features

- **Standard Hugo Theme Root**: Self-contained theme layout (`theme.json`, `theme.toml`, `hugo.json`, `layouts/`, `assets/`, `static/`, `exampleSite/`) compatible with standalone Hugo CLI builds and Asan Studio exports.
- **Asan Studio Contract v1 Compliant**: Full support for `studio.json` projection covering sites, pages, rich-text blocks, images, galleries, collections (`grid`, `list`, `masonry`), category filters, pagination, item detail views, logo, and favicon.
- **Bilingual (EN Default + FA)**: English (`en` / `ltr`) served at `/` by default and Persian (`fa` / `rtl`) at `/fa/`, complete with bilingual sample data (`assets/studio.json` and `assets/studio.fa.json`).
- **Light & Dark Mode**: Automatic system preference detection (`prefers-color-scheme`) paired with a persistent theme toggle (`localStorage`) built on CSS custom properties (`tokens` & `darkTokens`).
- **100% Offline Bundle**: Zero CDN dependencies. Local Arabic/Persian fonts (`Noto Sans Arabic`, `Noto Naskh Arabic`), vector logo, favicons, and sample photography are packaged in `static/`.

---

## Directory Structure

Organized strictly according to the [Hugo Directory Structure](https://gohugo.io/getting-started/directory-structure/) and [Asan Studio Theme Contract v1](https://github.com/arashashrafii/asan-studio-v2/blob/main/docs/THEME_CONTRACT_V1.md):

```text
.
├── theme.json            # Asan Studio manifest (id, name, version, contract, tokens)
├── theme.toml            # Standard Hugo theme metadata
├── hugo.json             # Base Hugo configuration
├── preview.png           # Theme preview card (1280x800)
├── LICENSE               # MIT License (Arash Ashrafi)
├── README.md
├── assets/
│   ├── studio.json       # Default English sample contract payload
│   └── studio.fa.json    # Persian sample contract payload
├── layouts/
│   ├── _default/baseof.html
│   ├── index.html
│   ├── page/single.html
│   ├── collection/single.html
│   ├── item/single.html
│   └── partials/         # studio-data.html + v2-* Contract v1 block renderers
├── static/
│   ├── favicon.png
│   ├── favicon.svg
│   ├── fonts/            # Local TTF webfonts & fonts.css
│   └── images/           # Local logo.svg & sample editorial imagery
└── exampleSite/
    ├── hugo.json         # Standalone bilingual Hugo demo config (/ and /fa/)
    └── content/          # Sample English & Persian route stubs
```

> **Note for theme authors:** Sample Markdown stubs live exclusively inside `exampleSite/content/` — never in root `content/`. During site generation, Asan Studio copies `assets/`, `layouts/`, `static/`, and `hugo.json` into a clean staging workspace and writes the user's `assets/studio.json` and `content/` tree.

---

## Developer Guide

### 1. Standalone Build with Hugo

Preview or build the bilingual `exampleSite` directly with Hugo (works offline with zero network calls):

```bash
# Start local Hugo dev server
hugo server -s exampleSite --themesDir ../.. --theme "$(basename "$PWD")"

# Build static output (/ for English, /fa/ for Persian)
hugo -s exampleSite --themesDir ../.. --theme "$(basename "$PWD")" -d ../public-demo
```

### 2. Local Node Preview Harness (Optional)

This repository also includes a lightweight Express + EJS preview server (`server.ts`, `src/`, `views/`) for rapid browser inspection without installing Hugo:

```bash
npm install
npm run dev
```

### 3. Creating a New Theme from AsanStarter

Click **Use this template** on GitHub to start a new Asan Studio theme repository, then follow these steps:

1. **Set a unique theme `id` in `theme.json`:**
   Use lowercase kebab-case matching `^[a-z0-9]+(?:-[a-z0-9]+)*$` (for example, `"editorial-mono"`).
2. **Update metadata in `theme.json` and `theme.toml`:**
   - Update `name`, `description`, `categories` (e.g. `["portfolio", "editorial"]`), `category`, and `repository`.
   - Set `"studioContractVersion": "1"` and update `version` using SemVer (e.g. `"1.0.0"`).
3. **Customize design tokens (`theme.json` & `layouts/_default/baseof.html`):**
   Adjust default `tokens` (light palette) and `darkTokens` (`background`, `foreground`, `accent`). Always reference `tokens` via CSS custom properties so user color customizations in Asan Studio override defaults automatically.
4. **Replace `preview.png`:**
   Provide a clear `1280x800` screenshot in the repository root and keep `"preview": "preview.png"` in `theme.json`.
5. **Keep all assets local:**
   Store all fonts, icons, and images under `static/`. Do not link external CDNs or Google Fonts URLs.
6. **Package & Publish a Versioned Release:**
   Create a clean `.zip` archive containing the theme root files (`LICENSE`, `README.md`, `hugo.json`, `preview.png`, `theme.json`, `theme.toml`, `assets/`, `layouts/`, `static/`, `exampleSite/`), compute its SHA-256 checksum, and attach it to a tagged GitHub Release (`v1.0.0`):

```bash
zip -r my-theme-1.0.0.zip LICENSE README.md hugo.json preview.png theme.json theme.toml assets layouts static exampleSite
shasum -a 256 my-theme-1.0.0.zip
```

---

## GitHub Repository Setup ("About" & Template Settings)

When publishing or updating the repository on GitHub:

- **Template repository**: Enable **Template repository** in *Settings → General*.
- **About Description**:
  `Official bilingual (EN/FA) Starter & default Hugo theme for Asan Studio implementing Theme Contract v1 with light/dark mode and offline assets.`
- **Website**:
  `https://github.com/arashashrafii/asan-studio-v2/blob/main/docs/THEME_CONTRACT_V1.md`
- **Topics**:
  `asan-studio`, `asan-studio-theme`, `hugo-theme`, `starter-template`, `bilingual`, `rtl`, `dark-mode`
