# Pradeep R — Personal Portfolio

A minimal, dark-themed personal developer portfolio for **Pradeep R** (Aspiring AI Engineer), built with **Vite**, **React**, **Tailwind CSS**, and **Lucide React**.

## Tech Stack

- [Vite](https://vite.dev/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Project Structure

```text
personal-portfolio/
├── public/
│   ├── profile.png          # PR monogram favicon
│   └── resume.pdf           # Resume PDF linked from the Home section
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Sticky top navigation with PR logo & mobile drawer
│   │   ├── Home.jsx         # Hero section with PR monogram emblem & quick actions
│   │   ├── About.jsx        # Overview and key academic/contact details
│   │   ├── Skills.jsx       # Categorized technical skills
│   │   ├── Projects.jsx     # Featured projects
│   │   ├── Education.jsx    # Academic background
│   │   ├── Achievements.jsx # Achievements & certifications section
│   │   ├── Contact.jsx      # Direct contact cards & frontend message form
│   │   └── Footer.jsx       # Footer with back-to-top link
│   ├── data/
│   │   └── portfolioData.js # Centralized file to update projects, links & achievements
│   ├── hooks/
│   │   └── useReveal.js     # IntersectionObserver scroll-reveal hook
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (included with Node.js)

## Installation & Running Locally

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open the local URL printed in the terminal (typically `http://localhost:5173`).

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview the production build locally:**

   ```bash
   npm run preview
   ```

> **Windows PowerShell note:** If `npm` fails with a PowerShell script execution policy error (`npm.ps1 cannot be loaded`), run `npm.cmd install` and `npm.cmd run dev` instead.

## Updating Portfolio Content

All personal info, projects, achievements, and optional social links live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

- **Projects:** Add repository URLs (`githubUrl`), live URLs (`liveUrl`), or tech stack tags (`tags`) inside `projectsList`.
- **Achievements:** Add entries to `achievementsList`.
- **Social Links:** Add your URLs to `socialLinks.github` and `socialLinks.linkedin` (empty links are hidden automatically).
- **Resume:** Replace `public/resume.pdf` with your updated resume PDF at any time.
