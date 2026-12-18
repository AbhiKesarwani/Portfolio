# Abhinav Kesarwani — Portfolio

Personal portfolio of **Abhinav Kesarwani**: Generative AI | LLM Engineering | Machine Learning | Software Engineering. Open to full-time opportunities.

Live site: [www.abhinavkesarwani.live](https://www.abhinavkesarwani.live/)

## Sections

About, Experience (Siemens, DMRC), Projects, Research, Skills, Achievements, Leadership, Certifications and Contact. The resume is available from the navbar, the mobile menu and the hero.

## Projects shown on the site

- SecureDocAI
- AI Interview Coach
- AI-Powered Code Review
- ThyroLens AI
- Campus Event & Club Resource Management System
- AI-Powered Academic Timetable Generator
- Computer Vision Waste Detection

Project content lives in `src/data/projects.ts`. Each project has a short card summary and a "Read more" dialog with the full description, technologies, highlights and links.

## Stack

React 18, TypeScript, Vite 7, plain CSS (`src/styles/global.css` with design tokens in `src/styles/tokens.css`) and Lucide icons.

## Commands

```bash
npm install     # install dependencies
npm run dev     # start the Vite dev server
npm run build   # type-check and build for production
```

`npm run preview` serves the production build locally.

## Structure

```text
public/        static assets (brand, photo, resume, robots.txt, sitemap.xml)
src/
  components/  layout, sections and ui components
  data/        navigation links and project data
  hooks/       scroll reveal, cursor glow, parallax, typewriter
  styles/      tokens.css and global.css
index.html     meta tags, Open Graph and JSON-LD
```

## Contact

- LinkedIn: https://www.linkedin.com/in/abhinav-kesarwani/
- GitHub: https://github.com/AbhiKesarwani/
- Email: abhinavkesarwani38@gmail.com
