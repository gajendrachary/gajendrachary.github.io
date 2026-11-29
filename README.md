# Gajendra Chary - Portfolio Website

A modern, lightning-fast personal portfolio website built with the **Hugo** static site generator.

Designed with clean typography, dark/light theme toggle, interactive project filters, timeline components, and full mobile responsiveness.

---

## ⚡ Quick Start

### 1. Run the local preview server
A self-contained Hugo binary is included in `./bin/hugo`. You can start the local development server instantly using:

```bash
./dev.sh
# or using Make:
make dev
# or directly:
./bin/hugo server -D
```

Open [http://localhost:1313](http://localhost:1313) in your browser to see your live portfolio with instant hot-reloading.

### 2. Build for production
```bash
./build.sh
# or using Make:
make build
# or directly:
./bin/hugo --gc --minify
```
The compiled, production-ready static site will be generated in the `public/` directory.

---

## 📁 Project Structure

```text
├── bin/
│   └── hugo                  # Pre-configured standalone Hugo extended binary
├── content/
│   └── projects/             # Markdown files for each project card
├── data/
│   ├── skills.yaml           # Skills, tech stack categories & proficiency
│   ├── experience.yaml       # Work experience timeline & achievements
│   └── education.yaml        # Degrees, certifications & licenses
├── layouts/                  # HTML templates & partial components
│   ├── _default/             # Base layouts (baseof.html, single.html, list.html)
│   ├── index.html            # Main landing page template
│   └── partials/             # Reusable sections (hero, about, skills, projects, etc.)
├── static/
│   ├── css/style.css         # Modern responsive CSS (Dark/Light mode)
│   ├── js/main.js            # Interactivity (Theme toggle, filters, typewriter)
│   ├── images/               # Avatars, icons, and graphics
│   └── resume.pdf            # Your downloadable CV/Resume
├── hugo.toml                 # Site configuration, bio, social links & metadata
├── dev.sh                    # Helper script to run local dev server
├── build.sh                  # Helper script to compile static production build
└── .github/workflows/        # Automated GitHub Pages deployment pipeline
```

---

## ✏️ How to Update Your Contents

All content is structured to be easily editable without touching complex code:

### 1. Update Profile & Social Links
Open [`hugo.toml`](file:///Users/apple/Desktop/gajendrachary-portfolio/hugo.toml):
- **`title` & `params.author`**: Your display name.
- **`params.role`**: Your headline / primary role (e.g. *Full Stack Software Engineer*).
- **`params.location`**: Your city & country.
- **`params.email`**: Your primary email address.
- **`params.bio`**: Short bio paragraph shown in the hero section.
- **`params.github`**, **`params.linkedin`**, **`params.twitter`**: Your profile URLs.
- **`params.stats`**: The 4 quick stats cards (Years of Experience, Projects, etc.).

### 2. Update Technical Skills
Open [`data/skills.yaml`](file:///Users/apple/Desktop/gajendrachary-portfolio/data/skills.yaml):
- You can edit existing categories (`Frontend Engineering`, `Backend & Systems`, `Cloud & DevOps`, `Databases & Tools`).
- Add, rename, or remove technologies under each category's `items:` list.

### 3. Update Work Experience
Open [`data/experience.yaml`](file:///Users/apple/Desktop/gajendrachary-portfolio/data/experience.yaml):
- Add your jobs under `history:`.
- Specify `role`, `company`, `location`, `period`, `summary`, bullet point `achievements`, and `technologies`.

### 4. Update Education & Certifications
Open [`data/education.yaml`](file:///Users/apple/Desktop/gajendrachary-portfolio/data/education.yaml):
- Add or edit your academic credentials under `degrees:`.
- Add your certifications under `certifications:` (e.g., AWS, CKA, Azure, Google Cloud).

### 5. Add or Edit Projects
Each project has its own Markdown file inside [`content/projects/`](file:///Users/apple/Desktop/gajendrachary-portfolio/content/projects/).

To add a new project:
1. Create a file like `content/projects/my-new-project.md`:
```yaml
---
title: "My Awesome Project"
date: 2024-11-01
category: "fullstack" # Options: fullstack, cloud, backend, opensource
summary: "A concise summary of what this project does and why it was built."
repo_url: "https://github.com/your-username/my-project"
live_url: "https://myproject.demo.com"
tags: ["React", "Go", "Docker", "PostgreSQL"]
highlights:
  - "Key feature or performance achievement #1"
  - "Key feature or performance achievement #2"
---

Detailed description and documentation of the project in Markdown...
```

### 6. Update Your Avatar & Resume
- **Profile Photo / Avatar**: Replace [`static/images/avatar.svg`](file:///Users/apple/Desktop/gajendrachary-portfolio/static/images/avatar.svg) or put a real photo (e.g. `static/images/avatar.jpg`) and update `avatar = '/images/avatar.jpg'` in `hugo.toml`.
- **Resume**: Replace [`static/resume.pdf`](file:///Users/apple/Desktop/gajendrachary-portfolio/static/resume.pdf) with your own PDF resume.

---

## 🚀 Deployment Guide

### Deploying to GitHub Pages (Automatic via GitHub Actions)
1. Initialize a git repository and commit your files:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio website"
   ```
2. Create a repository on GitHub (e.g. `gajendrachary.github.io` or `portfolio`).
3. Set your remote and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
4. On GitHub, navigate to **Settings > Pages**:
   - Under **Build and deployment > Source**, choose **GitHub Actions**.
   - The included `.github/workflows/hugo-deploy.yml` workflow will automatically build and publish your site!

### Deploying to Netlify or Vercel
- **Build Command**: `hugo --gc --minify`
- **Publish Directory**: `public`
- **Environment Variable**: `HUGO_VERSION = 0.143.0`
