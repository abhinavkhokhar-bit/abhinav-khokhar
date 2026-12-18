# abhinav-khokhar — Personal Portfolio

A personal portfolio website built with React 19, TypeScript, Vite, and Tailwind CSS for Abhinav Khokhar — Computer Science student and aspiring technology entrepreneur focused on AI-powered products, backend systems, databases, and financial technology.

---

## Key Features

- **Typed Content Layer (`src/data/`):** Structured TypeScript interfaces for achievements (`achievement.ts`), selected systems (`projects.ts`), engineering pillars (`thinking.ts`), current focus (`now.ts`), experiments (`experiments.ts`), writing notes (`writing.ts`), and site configuration (`siteConfig.ts`).
- **Featured Achievement (`Achievement.tsx`):** Highlights **IBM Db2Hack 2026 — 7th Place** out of 5,200+ registrations for FinSight AI.
- **Interactive Project Modal (`ProjectModal.tsx`):** Problem context, implementation breakdown, verified status, and source links for six featured systems (FinSight AI, AuditPilot, HackForge AI, VentureCompass, Real Estate Copilot, and RelayPoint).
- **Responsive Design & Motion:** Built with Tailwind CSS and Framer Motion with reduced-motion support and accessible navigation.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19, TypeScript |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS, PostCSS |
| **Animation & Icons** | Framer Motion, Lucide React |
| **Linting** | Oxlint |

## Project Structure

```text
abhinav-khokhar/
├── .github/workflows/ci.yml   # Automated lint & production build CI
├── public/                    # Static public assets (favicon, robots.txt, sitemap.xml)
├── src/
│   ├── assets/                # Local image/SVG assets
│   ├── components/            # UI sections (Hero, Achievement, SelectedWork, ProjectModal, etc.)
│   ├── data/                  # Typed content modules (siteConfig, achievement, projects, now, etc.)
│   ├── App.tsx                # Root application layout
│   └── main.tsx               # Entry point
├── index.html
├── LICENSE
├── package.json
└── vite.config.ts
```

## Setup & Running Locally

### Prerequisites

- Node.js >= 20
- npm >= 10

### Installation

```bash
git clone https://github.com/abhinavkhokhar-bit/abhinav-khokhar.git
cd abhinav-khokhar
npm ci
```

### Development Server

```bash
npm run dev
```

### Linting & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Known Limitations

- Static client-side application with no backend or CMS; content updates require editing `src/data/*.ts`.
- No automated unit or E2E test suite is currently configured beyond TypeScript type-checking (`tsc -b`), `oxlint`, and `vite build`.

## License

MIT License — see [LICENSE](LICENSE).
