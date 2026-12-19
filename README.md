# Abhinav Kesarwani — Portfolio

Personal portfolio of **Abhinav Kesarwani**, an AI & Data Science undergraduate working on Generative AI, LLM engineering, machine learning and software engineering.

**Live site:** [www.abhinavkesarwani.live](https://www.abhinavkesarwani.live/)

![Desktop hero](qa-screens/desktop-hero.jpg)

## Overview

A single-page, responsive React application with these sections:

Hero · Experience · Projects · Research · Skills · Achievements · Leadership · Certifications · Contact

Seven projects are shown in a carousel. Each card has a short description, an image and links; **Read More** opens a dialog with the problem, technical solution, features, technology stack, results, limitations and attribution.

## Technology stack

- React 18 and TypeScript
- Vite 7
- Plain CSS with design tokens
- Lucide React and React Icons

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

## Project data

All project content is in [`src/data/projects.ts`](src/data/projects.ts). The array order is the display order.

| Field | Used for |
|---|---|
| `title`, `description`, `visualPath` | The project card |
| `links.github`, `links.demo`, `links.liveDemo` | Buttons on the card and in the dialog; omit a link to hide its button |
| `details` | The Read More dialog |
| `details.resultsNote`, `details.attribution` | Optional caveats and third-party attribution |
| `technologies`, `highlights` | Kept as reference data; not currently displayed |

To add a project, append an object to the array and put its image in `public/photo/projects/` (16:9).

Navigation items, social links and the resume path are in [`src/data/navigation.ts`](src/data/navigation.ts). The resume served by the site is `public/resume/Resume4thYear.pdf`.

## Availability configuration

[`src/data/availability.ts`](src/data/availability.ts) is the single source for hiring status:

```ts
export const availability = {
  enabled: true,
  shortLabel: "Open to Work",
  title: "Open to Full-Time Opportunities",
  joining: "Available to join immediately",
  message: "…",
  action: { label: "Get in Touch", href: "#contact" },
  popup: { heading: "…", description: "…", roles: ["…"], connectLabel: "…", dismissLabel: "…" },
};
```

`enabled: false` removes the hero badge, the footer line, the floating tab (shown from 1024px wide) and the popup.

The popup opens once per browsing session, 5 seconds after the page loads, and waits while the visitor is scrolling, typing or has a dialog or menu open. Delete the `opportunity-popup-seen` key from `sessionStorage` to see it again.

The page description in `index.html` also mentions immediate availability and must be updated separately.

## Deployment

The site is hosted on Vercel with no `vercel.json`; the standard Vite preset applies:

- Build command: `npm run build`
- Output directory: `dist`

If the Vercel project is connected to this repository, pushing to the production branch deploys it. Production URL, canonical link, sitemap and social metadata use `https://www.abhinavkesarwani.live/`.

## Screenshots

| Projects | Project details | Mobile |
|---|---|---|
| ![Projects](qa-screens/desktop-projects.jpg) | ![Project details](qa-screens/desktop-project-details.jpg) | ![Mobile hero](qa-screens/mobile-hero.jpg) |

## Connect

- [LinkedIn](https://www.linkedin.com/in/abhinav-kesarwani/)
- [GitHub](https://github.com/AbhiKesarwani/)
- [Email](mailto:abhinavkesarwani38@gmail.com)

## License

This is a personal portfolio project. Unless otherwise stated, the source code and original assets are intended for personal use and reference.
