# Ranjith Palanisamy — Portfolio

A premium, single-page developer portfolio built with React and Vite. It features a dark theme, a 3D animated hero (Three.js), smooth scrolling (Lenis), a custom cursor, scroll-reveal animations, and a scroll progress indicator.

**Live site:** _add your Vercel URL here_

---

## Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Build tool:** [Vite 5](https://vitejs.dev/)
- **3D / graphics:** [Three.js](https://threejs.org/) (loaded via CDN)
- **Smooth scroll:** [Lenis](https://github.com/studio-freight/lenis) (loaded via CDN)
- **Fonts:** Space Grotesk, Manrope, Instrument Serif, JetBrains Mono (Google Fonts)
- **Styling:** Plain CSS (`src/index.css`)

## Features

- 🎬 3D animated hero section
- 🖱️ Custom cursor
- 📜 Buttery-smooth scrolling with graceful fallback to native scroll
- ✨ Scroll-reveal fade/rise animations via `IntersectionObserver`
- 📊 Scroll progress bar
- 📱 Responsive, mobile-first layout

## Project Structure

```
.
├── index.html              # Entry HTML — fonts, meta, Three.js & Lenis CDN scripts
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Root component: layout + scroll/reveal effects
│   ├── index.css           # Global styles
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Marquee.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Timeline.jsx
│       ├── Award.jsx
│       ├── Contact.jsx
│       ├── Footer.jsx
│       ├── CustomCursor.jsx
│       └── ScrollProgress.jsx
├── public/                 # Static assets (resume PDF, videos)
├── vite.config.js
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ranjith-p-portfolio

# Install dependencies
npm install
```

### Development

Start the dev server with hot module replacement:

```bash
npm run dev
```

Then open the URL shown in the terminal (default: http://localhost:5173).

### Production Build

```bash
# Build to the dist/ folder
npm run build

# Preview the production build locally
npm run preview
```

## Available Scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Preview the production build locally |

## Deployment (Vercel)

This is a static Vite site, so it deploys to [Vercel](https://vercel.com/) with zero configuration.

### Option A — Deploy from the Vercel dashboard

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repository.
3. Vercel auto-detects Vite. Confirm the build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**. Every push to the default branch triggers a production deploy, and every other branch / PR gets a preview deploy automatically.

### Option B — Deploy from the Vercel CLI

```bash
# Install the CLI (once)
npm i -g vercel

# Deploy a preview
vercel

# Deploy to production
vercel --prod
```

The first run prompts you to link the project; accept the auto-detected Vite settings above.

### Optional: `vercel.json`

Zero config works out of the box. If you'd rather commit the settings to the repo, add a `vercel.json` at the root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## Notes

- **Three.js** and **Lenis** are loaded from CDNs in `index.html` as globals rather than bundled. An internet connection is required at runtime for the 3D hero and smooth scroll; both degrade gracefully (the app falls back to native scrolling if Lenis fails to load).
- Static assets in `public/` (e.g. `Ranjith-Palanisamy-Resume.pdf` and `videos/`) are served from the site root.

## License

This project is personal/portfolio work. All rights reserved unless stated otherwise.
