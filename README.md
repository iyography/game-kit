# Game Kit — Claude Code Club

Turn **"make me a game about X"** into a polished, playable browser game — every time,
regardless of skill. This is the Claude Code skill behind Claude Code Club's game module.

## Install

```
/plugin marketplace add https://claudecodeclub.ai/marketplace.json
/plugin install game-kit@claudecodeclub
```

Then in any project:

```
/game-kit:build-game
```

…and describe your game. The skill generates the art, scaffolds the engine, builds the
mechanic, and **verifies it runs with zero console errors** before handing it back.

## What you get
- The right engine per game (Phaser for 2D / Matter physics for anything bouncy/angled; Babylon for 3D)
- Real AI-generated / CC0 art — never plain shapes
- Game juice (screen shake, hit-stop, particles, squash & stretch) + Web-Audio sound
- A locked quality bar (`GAME-STANDARD.md`) and a verify harness that blocks broken games

## What's inside
- `skills/build-game/SKILL.md` — the builder workflow
- `skills/build-game/GAME-STANDARD.md` — the quality contract
- `skills/build-game/template/` — the juicy Phaser starter
- `skills/build-game/tools/` — asset generator + verify harness (run `npm install` in `tools/` once)
- `skills/build-game/examples/` — a worked example to reskin

Built by [Claude Code Club](https://claudecodeclub.ai).
