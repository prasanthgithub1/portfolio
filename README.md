# Hari Prasanth — Next.js Portfolio

A complete multi-page developer portfolio built with **Next.js App Router, React, and TypeScript**.

## Features

- Responsive Home, About, Experience, Projects, Project Detail, and Contact pages
- Dynamic project routes using `src/app/projects/[slug]/page.tsx`
- Centralized portfolio content in `src/data/portfolio.ts`
- Dark/light theme with saved preference
- Mobile navigation
- Reusable components and SVG icons
- Contact API route with validation
- Optional Resend email delivery without an additional npm package
- ATS-friendly resume download from the `public/resume` folder (PDF and editable DOCX included)
- SEO metadata, Open Graph image, sitemap, robots, and custom 404 page
- No UI library dependency

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Contact form email delivery

By default, a successful contact submission opens the visitor's email application with the message prepared.

For direct server-side delivery, copy `.env.example` to `.env.local` and add a Resend API key:

```env
RESEND_API_KEY=your_key
CONTACT_FROM_EMAIL=Portfolio <verified-domain@example.com>
CONTACT_TO_EMAIL=hariprasanth.ahp@gmail.com
```

## Content updates

Edit `src/data/portfolio.ts` to update skills, experience, projects, education, achievements, and links.

The LinkedIn profile is set to `https://www.linkedin.com/in/hariprasanth-ahp/`. Project and GitHub URLs are intentionally not invented. Add the real links to each project object using `liveUrl` and `sourceUrl`.

## Windows clean-install recovery

If npm reports `ERESOLVE`, `react@undefined`, or an incomplete installation:

1. Ensure the drive has enough free storage.
2. Open PowerShell inside the project folder.
3. Run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\fix-install.ps1
```

The script removes partial `node_modules` and `.next` folders, verifies npm cache, installs dependencies, validates TypeScript, and starts the development server.

## Latest update

- Increased body, card, navigation, tag, contact, project, experience, and footer typography for improved readability.
- Updated the LinkedIn profile URL.
- Replaced the previous resume with `Hari_Prasanth_ATS_Resume.pdf`.
- Included an editable `Hari_Prasanth_ATS_Resume.docx` copy.
