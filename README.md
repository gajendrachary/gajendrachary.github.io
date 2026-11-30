# Gajendra Chary - Portfolio Website

A modern personal portfolio built with **Hugo** (`v0.170.1`) and the official [**Blowfish**](https://blowfish.page/) theme, configured in dark mode with zero custom hack CSS.

---

## ⚡ Quick Start

### 1. Run the local preview server
```bash
./dev.sh
# or:
./bin/hugo server -D
```
Open **[http://localhost:1313](http://localhost:1313)** in your browser.

### 2. Build for production
```bash
./build.sh
# or:
./bin/hugo --gc --minify
```
The compiled site is generated in `public/`.

---

## 📁 Project Structure

```text
├── bin/hugo                  # Bundled Hugo v0.170.1 binary
├── config/_default/
│   ├── hugo.toml             # Core Hugo settings & theme = "blowfish"
│   ├── languages.en.toml     # Author profile, bio, avatar, social links
│   ├── menus.en.toml         # Header & footer navigation links
│   ├── params.toml           # Blowfish appearance, layout, and feature flags
│   └── markup.toml           # Markdown & syntax highlighting config
├── content/
│   ├── _index.md             # Homepage lead, stats, and capability highlights
│   ├── about/_index.md       # Bio, tech stack badges, achievements overview
│   ├── experience/_index.md  # Work history timeline
│   ├── achievements/         # Featured achievement bundles (index.md + feature.svg)
│   ├── honours/              # Featured honours bundles (index.md + feature.svg)
│   ├── contact/_index.md     # Direct contact channels
│   └── projects/             # Selected work page bundles (index.md + feature.svg)
├── assets/
│   ├── img/avatar.svg        # Profile avatar
│   └── images/site-background.svg
├── static/
│   └── resume.pdf            # Downloadable PDF resume
├── themes/blowfish/          # Official Blowfish Hugo theme
└── .github/workflows/        # GitHub Pages auto-deploy workflow
```

---

## ✏️ How to Update Your Contents

| What to Update | File(s) to Edit |
| :--- | :--- |
| **Name, Bio, Headline, Social Links & Avatar** | [config/_default/languages.en.toml](file:///Users/apple/Desktop/gajendrachary-portfolio/config/_default/languages.en.toml) |
| **Theme Colors, Header & Homepage Layout** | [config/_default/params.toml](file:///Users/apple/Desktop/gajendrachary-portfolio/config/_default/params.toml) |
| **Navigation Menu Links** | [config/_default/menus.en.toml](file:///Users/apple/Desktop/gajendrachary-portfolio/config/_default/menus.en.toml) |
| **Homepage Stats & Capabilities** | [content/_index.md](file:///Users/apple/Desktop/gajendrachary-portfolio/content/_index.md) |
| **About, Skills, Education & Certifications** | [content/about/_index.md](file:///Users/apple/Desktop/gajendrachary-portfolio/content/about/_index.md) |
| **Work Experience Timeline** | [content/experience/_index.md](file:///Users/apple/Desktop/gajendrachary-portfolio/content/experience/_index.md) |
| **Contact Channels** | [content/contact/_index.md](file:///Users/apple/Desktop/gajendrachary-portfolio/content/contact/_index.md) |
| **Projects Showcase** | Folders inside [content/projects/](file:///Users/apple/Desktop/gajendrachary-portfolio/content/projects/) (`index.md` + `feature.*` thumbnail) |
| **Profile Photo** | Replace [assets/img/avatar.svg](file:///Users/apple/Desktop/gajendrachary-portfolio/assets/img/avatar.svg) (or add `avatar.jpg` and update `image` in `languages.en.toml`) |
| **Resume PDF** | Replace [static/resume.pdf](file:///Users/apple/Desktop/gajendrachary-portfolio/static/resume.pdf) |

---

## 🚀 Adding a New Project

Create a folder under `content/projects/my-new-project/` with an `index.md` and an optional `feature.png` / `feature.svg` thumbnail:

```markdown
---
title: "My New Project"
date: 2025-01-15
summary: "Short one-line summary shown on project cards."
categories: ["Full Stack"]
tags: ["Go", "React", "Docker"]
showSummary: true
---

Detailed project documentation, architecture notes, and links...
```
