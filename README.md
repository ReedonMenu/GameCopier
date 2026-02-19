# GameCopier

A Roblox game backup toolkit with:
- a Python CLI for protected local backups
- an advanced animated HTML control-center UI

> Use this only for place files you own and exported locally (`.rbxl` / `.rbxlx`).

## Python CLI quick start

1. Generate your API key:

```bash
python3 roblox_game_copier.py init-key
```

2. Copy your own place file into a backup folder:

```bash
python3 roblox_game_copier.py copy \
  --api-key "<PASTE_THE_KEY_YOU_GENERATED>" \
  --source ./MyGame.rbxl \
  --out-dir ./backups
```

## Advanced UI quick start

Open `index.html` in your browser for a modern control center with:
- glowing glassmorphism layout
- animated starfield background
- ripple click animation on buttons
- live status and simulated backup action flow

## Run tests

```bash
python3 -m unittest -v
```
