# Ondas Móvil — Landing Page

Static landing page for **Ondas Móvil**, a smartphone store featuring a dynamic product catalog, interactive purchase modal, light/dark theme toggle, contact section with embedded map, and a configurable WhatsApp floating button.

## Project Structure

```text
.
├── netlify.toml        # Netlify deployment configuration
├── README.md           # Project documentation
└── files/
    ├── index.html      # Semantic HTML structure, contact section & purchase modal
    ├── styles.css      # Green/black/blue/white palette, responsive layout & dark mode
    └── script.js       # Catalog data, filtering, purchase modal, WhatsApp config & clock
```

## Features

- **Dynamic Catalog & Filtering:** 12 smartphones across *Económica*, *Media*, and *Alta* tiers.
- **Purchase Modal:** Displays full specs, warranty, color selector, quantity calculator, and direct WhatsApp ordering.
- **Theme Toggle:** Light and dark mode persisted in `localStorage` with `prefers-color-scheme` fallback.
- **WhatsApp Integration:** Centralized configuration via `whatsappConfig` in `files/script.js`.
- **Contact Section:** Contact form with validation, store info card, and embedded OpenStreetMap location.

## Local Preview

Open `files/index.html` directly in your browser, or serve the `files/` directory with any static server (e.g., VS Code Live Server or `npx serve files`).

## Deploy to Netlify

This repository includes a `netlify.toml` preconfigured with `publish = "files"`, security headers, asset caching, and fallback routing.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In [Netlify](https://app.netlify.com/), select **Add new site → Import an existing project**.
3. Choose your repository — Netlify will automatically read `netlify.toml` (no build command required).
4. Click **Deploy site**.

Alternatively, deploy directly from the CLI:

```bash
netlify deploy --prod
```
