# Abhinav Kesarwani — Portfolio

Personal portfolio of **Abhinav Kesarwani**, an AI & Data Science undergraduate working on Generative AI, LLM engineering, machine learning and software engineering.

**Live site:** [www.abhinavkesarwani.live](https://www.abhinavkesarwani.live/)

## Overview

A single-page, responsive React application with these sections:

Hero · Experience · Projects · Research · Skills · Achievements · Leadership · Certifications · Contact

## Featured projects

1. **ReturnGuard — AI-Powered Refund Management** — governed multi-agent review of e-commerce returns (source code currently private; the card shows a note instead of a GitHub link)
2. **SecureDocAI** — offline, privacy-preserving RAG for document question answering
3. **AI Interview Coach** — voice-based interview practice
4. **AI-Powered Code Review** — automated pull-request review
5. **ThyroLens AI**
6. **Computer Vision Waste Detection**
7. **AI-Powered Academic Timetable Generator**
8. **Campus Event & Club Resource Management System**

Projects are shown in a carousel. Each card has a short description, an image and links (or a note where the source is private); **Read More** opens a dialog with the problem, technical solution, features, technology stack, results, limitations and attribution.

## Features

- **Responsive layout:** fluid layouts for phones, tablets, laptops and large desktops, checked in Chromium and Firefox.
- **Opportunity popup:** a dialog with **Let's Connect** and **Download Resume** actions, shown once per session (see [Availability configuration](#availability-configuration)).
- **Images:** WebP for photographs and banners; SVG for logos and the brand mark.
- **SEO:** page title and description, canonical URL, Open Graph and Twitter tags, JSON-LD `Person` data, `robots.txt` and `sitemap.xml`.
- **Accessibility:** semantic landmarks, a skip link, keyboard-operable controls with visible focus, native `<dialog>` modals that trap focus and return it on close, and reduced-motion support. This is not a formal accessibility audit and the site is not claimed to be WCAG compliant.

## Technology stack

- React 18 and TypeScript
- Vite 7
- Plain CSS with design tokens
- Lucide React (icons)

## Local development

Requires Node.js 20.19+ or 22.12+ (required by Vite 7) and npm.

```bash
git clone https://github.com/AbhiKesarwani/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

## Production build

```bash
npm run build     # type-check, then build into dist/
npm run preview   # serve the built site locally
```

## Repository structure

```text
├── index.html            Page metadata, structured data, fonts
├── public/               Served as-is
│   ├── brand/            Monogram / favicon
│   ├── photo/            Hero, project banners, logos, social preview
│   ├── resume/           Resume PDF
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── components/       layout/, sections/, ui/
    ├── data/             projects, navigation, availability
    ├── hooks/            scroll, typing, parallax and popup behaviour
    └── styles/           global.css, tokens.css
```

## Project data

All project content is in [`src/data/projects.ts`](src/data/projects.ts). The array order is the display order.

| Field | Used for |
|---|---|
| `title`, `description`, `visualPath` | The project card |
| `links.github`, `links.demo`, `links.liveDemo` | Buttons on the card and in the dialog; omit a link to hide its button |
| `details` | The Read More dialog |
| `details.resultsNote`, `details.attribution` | Optional caveats and third-party attribution |
| `sourceNote` | Replaces the GitHub button when the source is private |
| `details.gallery` | Optional screenshots shown in the dialog |
| `technologies`, `highlights` | Kept as reference data; not currently displayed |

To add a project, append an object to the array and put its image in `public/photo/projects/` (16:9).

Navigation items, social links and the resume path are in [`src/data/navigation.ts`](src/data/navigation.ts). The resume served by the site is `public/resume/Resume4thYear.pdf`.

## Availability configuration

[`src/data/availability.ts`](src/data/availability.ts) is the single source for hiring status:

```ts
export const availability = {
  enabled: true,
  shortLabel: "Open to Work",
  status: "Available from January 2027",
  message: "Seeking full-time roles or internship opportunities with the potential for a Pre-Placement Offer (PPO).",
  action: { label: "Get in Touch", href: "#contact" },
  popup: { heading: "…", roles: ["…"], connectLabel: "…", resumeLabel: "…" },
};
```

`status` and `message` appear in the floating "Open to Work" tab (shown from 1024px wide) and the popup. `enabled: false` removes both.

The popup opens once per browsing session, 1.5 seconds after the app mounts, and waits while the visitor is scrolling, typing or has a dialog or menu open. Delete the `opportunity-popup-seen` key from `sessionStorage` to see it again.

The page description, Open Graph and structured data in `index.html` also mention availability and must be updated separately.

## Deployment

The site is hosted on Vercel with no `vercel.json`; the standard Vite preset applies:

- Build command: `npm run build`
- Output directory: `dist`

If the Vercel project is connected to this repository, pushing to the production branch deploys it. Production URL, canonical link, sitemap and social metadata use `https://www.abhinavkesarwani.live/`.

## Connect

- [LinkedIn](https://www.linkedin.com/in/abhinav-kesarwani/)
- [GitHub](https://github.com/AbhiKesarwani/)
- [Email](mailto:abhinavkesarwani38@gmail.com)

## License

This is a personal portfolio project. Unless otherwise stated, the source code and original assets are intended for personal use and reference.
