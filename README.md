# CYCLO — Privacy-First Menstrual Health & Cycle Companion

[![CI](https://github.com/nafisdevtale/CYCLO/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/nafisdevtale/CYCLO/actions/workflows/ci.yml)


[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Built with React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![PWA](https://img.shields.io/badge/App-Progressive%20Web%20App-5a4fcf)](https://web.dev/progressive-web-apps/)

**CYCLO** is a privacy-conscious menstrual health and cycle companion designed around dignity, accessibility, and user control. It brings cycle logging, health education, personal insights, supportive tools, and optional AI features into a responsive web application.

**Live application:** [cyclo-nafisdevtale7-2056.vercel.app](https://cyclo-nafisdevtale7-2056.vercel.app)

## Hackathon recognition

**🏆4th Place — HackCache** | **Team Xspark**

Originally presented as Saheli, CYCLO was presented at HackCache, where Team Xspark secured fourth place. The result is listed on the [official HackCache leaderboard](https://cachedinfo.in/hackcache).

> **Health disclaimer:** CYCLO is an educational and self-care companion. It is not a medical device and does not diagnose, treat, or replace advice from a qualified healthcare professional. Cycle and fertility estimates are uncertain and must not be used as contraception.

---

## At a glance

- **Local-first by design:** personal cycle records are stored in the browser using IndexedDB.
- **Optional vault protection:** browser WebCrypto-based encryption is available for protected local data.
- **Cycle tracking and insights:** log periods and symptoms, review recorded history, and view cautious estimates with uncertainty.
- **Health education:** access learning material, symptom information, and preparation tools for clinical visits.
- **Multilingual interface:** English, Hindi, and Marathi resources are maintained in `src/i18n/`.
- **Supportive companion tools:** self-care, reminders, pregnancy information, and companion experiences.
- **Optional connected features:** AI requests, community services, partner connectivity, and push notifications depend on explicit user actions and deployment configuration.
- **Installable experience:** responsive PWA support with offline-oriented behavior.

## Product areas

| Area                   | What it provides                                                              |
| ---------------------- | ----------------------------------------------------------------------------- |
| Daily tracking         | Today dashboard, period logging, calendar, and symptom records                |
| Insights               | Summaries and patterns derived from the history a user has entered            |
| Learn & guidance       | Cycle education, health topics, safety guidance, and visit preparation        |
| AI workspace           | DIVA coordination and specialist experiences; remote inference is optional    |
| Self-care & discovery  | Educational resources, comfort suggestions, and curated content               |
| Community & connection | Pseudonymous community and partner features, subject to service configuration |
| Privacy & controls     | App lock, discreet presentation, data export/import, and deletion controls    |

Feature availability can depend on browser support, user settings, and configured backend services.

## Architecture

CYCLO uses a client-led architecture. Core diary workflows and cycle calculations run in the browser; optional network-backed capabilities are kept separate.

```mermaid
flowchart TD
    UI[React application] --> State[Application state]
    State --> Cycle[Cycle and insights engines]
    State --> Local[Local data layer]
    Local --> IDB[(IndexedDB)]
    Local --> Vault[WebCrypto vault]
    State --> I18n[English / Hindi / Marathi]
    State -. Optional, user initiated .-> AI[AI service]
    State -. Optional .-> Community[Community service]
    State -. Optional .-> Push[Web Push service]
```

### Privacy boundaries

- Cycle dates, symptoms, notes, and personal settings are designed to remain in local browser storage.
- Optional encryption uses browser cryptography APIs; users should still protect their device and browser profile.
- AI requests are a separate, opt-in network feature. Review the in-app consent and data-sharing explanation before using it.
- Community, partner, and push functionality may transmit the minimum data needed to operate those features when enabled.
- Local-first storage is not a substitute for device security, secure backups, or a formal privacy certification.

See [CYCLO Privacy Model](docs/SAHELI_PRIVACY_MODEL.md), [Security Threat Model](docs/SAHELI_11_SECURITY_THREAT_MODEL.md), and [Compliance Register](COMPLIANCE.md).

## Safety and medical safeguards

CYCLO includes deterministic safety guidance and educational references, but automated keyword screening cannot identify every emergency or replace clinical assessment. Seek urgent in-person care for severe or rapidly worsening symptoms.

- Cycle estimates are based on recorded history and are inherently uncertain.
- Fertility estimates should never be relied on to prevent pregnancy.
- Adolescent experiences and irregular cycles require additional caution.
- Formal clinical review, legal review, and independent translation certification remain separate from software implementation. Their status is tracked in [COMPLIANCE.md](COMPLIANCE.md).

## Technology

| Layer             | Technologies                                                  |
| ----------------- | ------------------------------------------------------------- |
| UI                | React 19, TypeScript, Vite                                    |
| Styling           | Tailwind CSS v4                                               |
| Routing           | TanStack Router                                               |
| Local persistence | IndexedDB                                                     |
| Encryption        | Web Crypto API                                                |
| Optional services | Supabase, server endpoints, Web Push, AI provider integration |
| Testing           | Vitest, React Testing Library, JSDOM                          |
| Code quality      | ESLint, Prettier                                              |

The dependency and script definitions in [package.json](package.json) are the source of truth for the current toolchain.

## Run locally

### Requirements

- [Bun](https://bun.sh/) (preferred)
- A supported modern browser

### Setup

```bash
git clone https://github.com/nafisdevtale/Hackcache---CYCLO-.git
cd Hackcache---CYCLO-
bun install
bun run dev
```

Vite prints the local development URL in the terminal.

### Environment configuration

Start from [`.env.example`](.env.example) and [`.env.local.example`](.env.local.example). Configure only the services you intend to run. Do not commit real API keys, service-role credentials, VAPID private keys, or production secrets.

Detailed setup notes: [Environment Setup](docs/ENVIRONMENT_SETUP.md).

### Quality checks

Run the checks supported by the repository scripts:

```bash
bun run test
bun run lint
bun run i18n:check
bun run build
```

For a development preview of the production build:

```bash
bun run preview
```

## Repository guide

- `src/pages/` — product screens and page-level workflows
- `src/components/` — reusable interface components
- `src/lib/` — cycle, storage, encryption, safety, AI orchestration, and feature logic
- `src/content/` — educational content and source references
- `src/i18n/` — language dictionaries and locale utilities
- `src/routes/` — route entry points
- `public/` — PWA assets and service worker
- `supabase/migrations/` — database schema migrations for optional connected features
- `docs/` — architecture, audits, acceptance records, and implementation notes
- `COMPLIANCE.md` — privacy, regulatory, and external-review status
- `AUDIT.md` — engineering audit history and verification caveats

The documentation directory contains historical implementation and acceptance records. Read each report's date, scope, and status before treating it as evidence of the current production deployment.

## Project status and responsible use

This repository contains an actively developed application and its supporting engineering records. A passing local test or build does not by itself prove that every workflow is secure, clinically validated, accessible in every language, or correctly configured in production. Deployment-specific behavior must be verified against the deployed environment.

For known limitations, environment-dependent features, and pending external reviews, consult [AUDIT.md](AUDIT.md) and [COMPLIANCE.md](COMPLIANCE.md).

## License

This project is distributed under the [MIT License](https://opensource.org/licenses/MIT).

---

_CYCLO — a more private, thoughtful space for understanding your cycle and wellbeing._
