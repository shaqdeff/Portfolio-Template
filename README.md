# Kenny Chan — Developer Portfolio

Personal portfolio of **Kenny Chan**, Full-Stack Software Engineer & Senior Application Analyst.

Rewritten from a legacy forked template into a bespoke, lightweight static SPA demonstrating **AI-assisted software engineering**, enterprise full-stack architecture, and clean static container deployment.

## Highlights

- **Editorial Dark & Warm Neutral Design System**: Built with pure Vanilla CSS custom properties—zero Tailwind or WebGL bloat.
- **AI-Driven Engineering Showcase**: Interactive 5-stage AI-assisted SDLC workflow (Spec & Architecture → Context & System Design → Agentic Implementation → QA & Verification → CI/CD) plus a transparent breakdown of how this portfolio was rebuilt.
- **Client-Side "Ask About Kenny" Assistant**: Grounded Q&A drawer powered by a deterministic local knowledge engine synced with `CV_Kenny_Chan.pdf`—100% static with zero backend servers or API keys.
- **Filterable Case Studies & Career Track**: Detailed breakdowns for Pocket Trader (10+ country PSP integration & 4-month web revamp), HKT Flexi, and Quality HealthCare TPA backoffice & reporting systems.
- **Zero-Change Static Deployment**: Builds cleanly to `dist/` for the existing `Dockerfile` + GitHub Actions → GHCR → Portainer pipeline.

## Tech Stack

- **Framework**: React 18 + Vite 5
- **Animation & Icons**: Framer Motion + Lucide React
- **Styling**: Pure Vanilla CSS (`src/index.css`)
- **Contact Form**: EmailJS (`@emailjs/browser`)
- **Deployment**: Docker (`http-server dist`) + GitHub Actions + Portainer

## Getting Started

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Author

**Kenny Chan**
- Website: [kennyphchan.me](https://kennyphchan.me)
- GitHub: [@ph-kenny-chan](https://github.com/ph-kenny-chan)
- LinkedIn: [linkedin.com/in/kennychanph](https://www.linkedin.com/in/kennychanph)