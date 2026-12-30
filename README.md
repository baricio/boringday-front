# BoringDay Web

**Never stay bored. Find something happening near you.**

> [!NOTE]
> This project is a work in progress. The interface is ready, but it shows sample events and is not connected to the API yet.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

BoringDay Web is the front end of BoringDay. It finds your city and suggests three random experiences happening there **today**: shows, talks, workshops, parties and more. Its public name is **Sem Tédio**. The data will come from the [BoringDay API](https://github.com/baricio/boringday).

## Table of contents

- [Status](#status)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Connecting to the API](#connecting-to-the-api)
- [Project structure](#project-structure)
- [Design tooling](#design-tooling)
- [License](#license)

## Status

| Feature | State |
| --- | --- |
| Draw of three experiences, details and full agenda | Done, with sample events |
| Loading, empty and error states | Done |
| Asking for the browser location | Done |
| Finding the city of a location, and the cities nearby | Sample implementation |
| Fetching experiences from the API | Planned |

## Requirements

| Dependency | Version |
| --- | --- |
| [Node.js](https://nodejs.org) | 20.19+ or 22.12+ (required by Vite 8) |
| [npm](https://docs.npmjs.com/cli) | Bundled with Node.js |

## Getting started

```bash
git clone https://github.com/<your-user>/boringday-web.git
cd boringday-web

npm install
npm run dev   # starts the app at http://localhost:5173
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload. |
| `npm run build` | Type-check with `tsc` and create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Lint the code with ESLint. |
| `npm test` | Run the unit tests of the draw and the schedule with Vitest. |

In development, `?estado=` opens a state for review without asking for the location: `localizando`, `sem-permissao`, `carregando`, `regiao`, `poucos`, `vazio`, `erro` or `sem-dados`. The production build ignores it.

## Connecting to the API

> Planned: the app does not call the API yet. The three functions to replace are in [src/data/experiences.ts](src/data/experiences.ts).

The front end will consume the [BoringDay API](https://github.com/baricio/boringday). Follow its [getting started guide](https://github.com/baricio/boringday#getting-started) to run it locally. By default it listens on `http://localhost:8000` and exposes one endpoint:

```bash
curl "http://localhost:8000/api/experience?city=sao-paulo-sp"
```

See the API's [reference](https://github.com/baricio/boringday#api-reference) for the response format.

## Project structure

```text
src/
├── main.tsx      # App entry point
├── App.tsx       # Chooses the screen for the state of the data
├── components/   # Screens (home, agenda) and the parts they share
├── hooks/        # Location and data, draw, screens in the browser history
├── lib/          # Draw, schedule and text formatting, with their tests
├── data/         # Access to the data, with sample events for now
└── index.css     # Tailwind import, font and styles
public/           # Static assets
design/           # Design files (FigCraft)
scripts/          # Development scripts (FigCraft MCP launcher)
skills/           # Agent skills (e.g. commit)
```

## Design tooling

The `figcraft` [MCP](https://modelcontextprotocol.io) server lets AI agents work with the FigCraft desktop app through its command line tool. It is configured in [.mcp.json](.mcp.json) and [.vscode/mcp.json](.vscode/mcp.json), which both run [scripts/figcraft-mcp.mjs](scripts/figcraft-mcp.mjs).

- Install FigCraft first. The script finds `figcraft-cli` or `figcraft.cli` (snap) on the `PATH`; for any other location, set `FIGCRAFT_CLI` to its full path.
- Start your agent from the project root, because `.mcp.json` uses a relative path.
- Turn on **Preferences › AI agents** in FigCraft (or the AI-MCP switch in the ArtCraft Launcher). Otherwise calls run in a headless session without a window.
- File access is limited to [design/](design). Keep `.figcraft` files and exports there.
- If the app is closed, `--when-closed launch` opens it automatically.

## License

Released under the [MIT License](LICENSE).
