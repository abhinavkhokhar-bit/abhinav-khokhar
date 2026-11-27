# abhinav-khokhar — Personal Engineering & Product Portfolio

A minimalist personal website built with React 19, TypeScript, Vite, and Tailwind CSS, showcasing selected engineering concepts, writing notes, and technical thinking.

---

## Problem & Purpose

Standard developer portfolios often rely on generic templates with heavy animations and little substance. This site is structured as a focused, data-driven personal web application where projects, essays, and current focus areas are typed in `src/data/` and rendered through modular React components.

## Key Features

- **Typed Content Layer (`src/data/`):** Structured TypeScript interfaces for projects (`projects.ts`), engineering philosophy (`thinking.ts`), current focus (`now.ts`), experiments (`experiments.ts`), and writing notes (`writing.ts`).
- **Interactive Project Modal:** Detailed problem-statement and architecture breakdown view for each featured concept (`ProjectModal.tsx`).
- **Responsive Design & Motion:** Built with Tailwind CSS and Framer Motion with clean typography and accessible navigation.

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
├── public/                    # Static public assets
├── src/
│   ├── assets/                # Local image/SVG assets
│   ├── components/            # UI sections (Hero, SelectedWork, ProjectModal, etc.)
│   ├── data/                  # Typed content modules (siteConfig, projects, now, etc.)
│   ├── App.tsx                # Root application layout
│   └── main.tsx               # Entry point
├── index.html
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
