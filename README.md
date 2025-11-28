# Royal 3D Chess

A cross-platform, 3D chess application with high-quality visuals, configurable AI opponents, networked multiplayer, and replay/analysis tools. This README documents the repository layout, getting started steps, build instructions for common platforms, gameplay controls, development tips, and contribution guidelines.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology & Dependencies](#technology--dependencies)
- [Getting Started](#getting-started)
   - [Clone](#clone)
   - [Engine-specific setup (Unity / Godot)](#engine-specific-setup-unity--godot)
- [Running Locally](#running-locally)
   - [Editor play](#editor-play)
   - [Headless / CLI (AI / engine builds)](#headless--cli-ai--engine-builds)
- [Build Targets](#build-targets)
- [Controls](#controls)
- [Project Structure](#project-structure)
- [Assets & Licensing](#assets--licensing)
- [Contributing](#contributing)
- [Testing](#testing)
- [Troubleshooting & FAQ](#troubleshooting--faq)
- [Roadmap](#roadmap)
- [Credits](#credits)

---

## Overview

Royal 3D Chess aims to be a polished chess experience focused on:
- Intuitive 3D board and camera
- Multiple themes and piece sets
- Human vs Human, Human vs AI, and Online multiplayer
- Game analysis, move history, and PGN import/export
- Replays and time controls

This repository contains source code, assets, scenes, and build scripts.

---

## Features

- Full ruleset: castling, en passant, promotion, draw conditions
- Configurable AI difficulty (search depth / heuristics / opening book)
- Local multiplayer and optional online match-making (server-client)
- Board themes, piece models, and visual effects (shaders, lighting)
- Replay and analysis UI with move list and engine evaluation
- Save/load games (PGN), export screenshots, and share replays

---

## Technology & Dependencies

- Primary engine: Unity (recommended) or Godot (alternative)
- Supported runtimes: Windows, macOS, Linux, WebGL, optionally mobile
- Languages: C# (Unity) or GDScript/C# (Godot)
- Optional server: Node.js + WebSocket (for multiplayer lobby/matchmaking)
- Tools:
   - Git
   - Unity Hub / Unity Editor (version specified in ProjectSettings/README)
   - (Optional) .NET SDK for CLI tools
   - (Optional) npm/yarn for server components

Replace or adapt versions in the repository root config files.

---

## Getting Started

1. Clone the repository:
    git clone https://github.com/your-org/royal-3d-chess.git
    cd royal-3d-chess

2. Read engine-specific README snippets below and open the project in your engine/editor.

### Engine-specific setup (Unity / Godot)

Unity (recommended)
- Install Unity Hub and the Unity Editor version specified in `ProjectSettings/ProjectVersion.txt`.
- Open Unity Hub → Add → select the cloned folder.
- Let Package Manager restore packages (may require internet).
- Open the main scene (e.g., `Assets/Scenes/Main.unity`) and press Play.

Godot (alternative)
- Install Godot 3.x or 4.x depending on repo target.
- Open Godot, import the project folder.
- Open the main scene and run.

Server (multiplayer lobby)
- cd server
- npm install
- npm start
- Configure server URL in client settings (see `Assets/Config` or `config.json`).

---

## Running Locally

Editor play
- Use the engine editor's play button to run locally and iterate quickly.
- Use Development/Debug builds to enable logging and profiler.

Standalone build (Unity example)
- File → Build Settings → select platform → Build.
- Enable Development Build for verbose logging.

Headless / CLI (for AI matches)
- There may be a headless build target for automated matches. See `tools/` for scripts to run engine with no graphics.

---

## Build Targets

Common build targets:
- Windows (x86_64) — .exe
- macOS — .app
- Linux — executable
- WebGL — browser build
- Android / iOS (mobile) — optional

CI: add build automation (GitHub Actions) to produce releases for key platforms.

---

## Controls

Default mouse + keyboard controls (can be remapped in settings):
- Left-click: select piece / confirm move
- Right-click / Esc: cancel selection / deselect
- Drag or WASD + mouse: rotate / pan camera
- Mouse wheel: zoom
- UI:
   - Undo / Redo buttons
   - Pause / Resume
   - Offer draw / Resign
   - Clock controls for time management

Touch:
- Tap to select / drag to move
- Pinch to zoom / two-finger rotate

---

## Project Structure

A typical layout (adapt to the repo's actual layout):

- Assets/                — engine assets, scenes, prefabs, scripts
   - Scenes/
      - Main.unity
      - Menu.unity
   - Scripts/
      - Game/
         - ChessRules.cs
         - BoardController.cs
         - AI/
      - UI/
   - Models/               — 3D models, piece sets
   - Materials/            — shaders, textures
- server/                — optional multiplayer server
   - src/
   - package.json
- tools/                 — build scripts, headless runners
- docs/                  — design docs, protocol specs
- LICENSE
- README.md

Update this section to reflect the actual repository.

---

## Assets & Licensing

- Third-party assets included in this project must have licenses documented.
- Check `LICENSE` and `assets-licenses.md` for third-party attributions.
- Replace or remove proprietary assets if redistributing.

---

## Contributing

- Read CONTRIBUTING.md (if present).
- Typical workflow:
   - Fork → feature branch → Pull Request
   - Write unit/integration tests for new logic
   - Follow code style guidelines (C# conventions)
- Coding standards:
   - Clear commit messages
   - Small, focused PRs
   - Include screenshots/recordings for visual changes

---

## Testing

- Unit tests for core chess rules (move generation, check/mate detection).
- Integration tests for AI vs AI matches (stability, time controls).
- Run tests via the engine test runner or custom test harness in `tests/`.

---

## Troubleshooting & FAQ

- "Project fails to open in Unity": ensure correct Unity version, delete Library/ and let Unity reimport.
- "Build crashes on startup": run Development Build and check logs (Editor log / device logs).
- "Multiplayer not connecting": confirm server URL, CORS, and firewall settings.

---

## Roadmap

Planned improvements:
- Improved AI (neural network / MCTS hybrid)
- Ranked online play and ladders
- Cross-platform save sync
- Custom piece/board editor
- Accessibility features (high-contrast, screen reader support)

---

## Credits

- Core development: list maintainers and contributors
- Assets: list artists, modelers, and vendors
- Third-party libraries: list and link licenses

---

If any of the engine/tooling specifics above do not match this repository, update the sections accordingly and include exact Unity/Godot versions and build scripts. For questions about running or building, open an issue with platform, engine version, and log excerpts.
