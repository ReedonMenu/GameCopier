# GameCopier

Dark-themed web UI + local CLI for duplicating **your own exported Roblox place files**.

## Important
This project is for files you own and are authorized to copy. Do not use it to duplicate other creators' games without permission.

## Web UI
Open `index.html` to use the themed “Game Copier” page.

- Paste a local file path (`.rbxl` or `.rbxlx`)
- Click **COPY GAME!**
- The UI validates input and shows the prepared local-copy status

## Python CLI
Generate key:

```bash
python3 roblox_game_copier.py init-key
```

Copy local file:

```bash
python3 roblox_game_copier.py copy \
  --api-key "<PASTE_KEY>" \
  --source ./MyGame.rbxl \
  --out-dir ./backups
```

## Tests

```bash
python3 -m unittest -v
```
