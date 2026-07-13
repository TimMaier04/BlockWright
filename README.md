<div align="center">
  
# Blockwright

**No-code visual test builder for the web — compose Playwright E2E tests with drag-and-drop Blockly blocks instead of writing code.**

![Status](https://img.shields.io/badge/status-prototype-orange)
![Made with TypeScript](https://img.shields.io/badge/made%20with-TypeScript-3178C6?logo=typescript&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-desktop%20app-47848F?logo=electron&logoColor=white)

</div>

---

## ⚠️ Project status: early prototype

Blockwright started as the final project for a German vocational IT apprenticeship (*Fachinformatiker Anwendungsentwicklung*, IHK final exam). What's in this repo is the **original proof-of-concept**: it proves the core idea works — visually composing test flows in Blockly and executing them against a real browser via Playwright — but it deliberately covers only a narrow set of interactions and hasn't been hardened for production use.

I'm actively reworking and extending it, Expect breaking changes while this evolves. Feedback and issues are welcome.

## Demo

<div align="center">
  <img src=".github/assets/demo.gif" alt="Blockwright demo: building and running a test visually" width="800" />
</div>

## Why

Classic E2E test automation (e.g. hand-written Playwright/TypeScript) is powerful but ties test creation and maintenance to people who can code. Small UI or flow changes often force a developer to touch the test suite, and tests stay closely coupled to implementation details (selectors, async logic), which limits reusability. Blockwright explores whether **visually composed tests**, backed by a structured JSON data model instead of hand-written code, can make test creation faster and more accessible — without giving up the reliability of a real browser automation engine underneath.

## How it works

<div align="center">
  <img src=".github/assets/UML_Komp.png" alt="Blockwright demo: building and running a test visually" width="800" />
</div>

- **Visual editor** — built on [Blockly](https://developers.google.com/blockly); actions, assertions, and structural blocks (steps/sequences) are dragged together instead of written as code.
- **JSON data model** — the workspace compiles into a `TestConfig` object: a hierarchical, machine-readable description of the test (composite pattern), acting as the single source of truth for both the editor and the runner.
- **TestRunner** — a standalone execution engine, decoupled from the UI, that interprets `TestConfig` and drives [Playwright](https://playwright.dev) to execute the test in a real browser (Chromium/Firefox). Failures are mapped back to the originating block for visual debugging.
- **Desktop app** — editor and runner are packaged together with [Electron](https://www.electronjs.org/), so the whole thing runs as a single installable app with no separate CLI required.

## Screenshots

<div align="center">
  <img src=".github/assets/ui.png" alt="Blockwright visual editor" width="800" />
</div>

## Tech stack

| Layer | Technology |
|---|---|
| Visual editor | Blockly |
| Test execution | Playwright |
| Desktop shell | Electron |
| Language | TypeScript |
| Packaging | Electron Forge |

## Getting started

```bash
git clone https://github.com/TimMaier04/BlockWright.git
cd blockwright
npm install
npx playwright install  # downloads the browser binaries Playwright drives
npm run <test/dev/make>
```

## Roadmap

- [ ] Self-registering block/plugin system (decouple new interaction types from the interpreter core)
- [ ] Stricter `TestNode` schema typing
- [ ] CI/CD wrapper script for headless `TestRunner` execution
- [ ] Expanded block library (loops, conditionals, additional assertion types)
- [ ] Persistable, shareable test reports

