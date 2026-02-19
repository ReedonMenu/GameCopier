# GameCopier

A **local Roblox game backup copier** protected by a custom API key.

> This project is for backing up Roblox game files that you already own and exported locally (`.rbxl` / `.rbxlx`).

## Quick start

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

## Run tests

```bash
python3 -m unittest -v
```
