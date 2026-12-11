# Dhruv Kolhe — Design Portfolio

A interactive portfolio website built with **React 19**, **TypeScript**, **Vite 7**, and **Tailwind CSS v4**. Showcases machine-learning platforms, AI contract auditors, ERP/CRM systems, healthcare credentials, and browser-based games.

## Live Demo

- [Portfolio Site](https://dhruv-kolhe-portfolio.vercel.app)

## Tech Stack

- **React 19** + **TypeScript** + **Vite 7**
- **Tailwind CSS v4** with custom theming (light/dark with view transitions)
- **GSAP** for scroll-based animations and timelines
- **Framer Motion** for entrance animations
- **Lenis** for smooth locomotive scroll
- **React Router DOM** for navigation
- **Lucide React** for icons

## Features

- 🌓 **Dark/Light theme** with system preference respect and view-transition animations
- 📜 **Smooth scrolling** with Lenis and GSAP ScrollTrigger
- 🎬 **Cinematic preloader** with image loading and counter
- 🖱️ **Custom cursor** that morphs for links and labeled elements
- 🧭 **Sticky chapter rail** for section navigation
- 📦 **Project case studies** with modular sections (Overview, Challenge, Approach, Results, Gallery)
- ♿ **Accessibility-focused** with skip links, ARIA labels, and reduced-motion support
- 🎨 **Split-text animation** component for headline effects

## Project Structure

```
src/
├── App.tsx           # Root component with routing
├── main.tsx          # Entry point
├── index.css         # Tailwind + custom theming
├── components/       # Reusable UI components
│   ├── Cursor.tsx            # Custom pointer cursor
│   ├── Preloader.tsx         # Loading screen
│   ├── Nav.tsx               # Navigation with theme toggle
│   ├── ThemeToggle.tsx       # Light/dark switch
│   ├── TransitionProvider.tsx# View transition wrapper
│   ├── ChapterRail.tsx       # Sticky section navigation
│   ├── Magnetic.tsx          # Magnetic hover effect
│   └── Split.tsx             # Split-text headline
├── pages/
│   ├── Home.tsx              # Full portfolio homepage
│   └── CaseStudy.tsx         # Dynamic project case study
├── sections/           # Page sections (Hero, About, Work, etc.)
├── lib/
│   ├── data.ts               # Project data and SOCIALS constants
│   ├── motion.ts             # GSAP/Framer Motion helpers
│   ├── scroll.ts             # Smooth scroll utilities
│   ├── theme.ts              # Theme management with view transitions
│   └── useActiveSection.ts   # Active section tracking
└── assets/                 # Static assets
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start development server with HMR |
| `build` | Type-check and build for production |
| `lint | Run ESLint |
| `preview` | Preview production build locally |

## Adding a New Project

1. Add a new object to the `PROJECTS` array in `src/lib/data.ts`
2. Follow the existing `Project` type structure
3. Include images in `src/assets/shots/` referenced by the `src` path
4. Add a case study route in `src/App.tsx` if needed

## Customization

- **Theme colors** — Edit CSS variables in `src/index.css`
- **Color scheme** — Toggle between light/dark via the nav or system preference
- **Animations** — Controlled via GSAP timelines; disable with `prefers-reduced-motion`
