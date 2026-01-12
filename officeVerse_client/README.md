# officeVerse_client

Phaser-based client for OfficeVerse — lightweight static-site project that runs in the browser.

## Quick start

Requirements
- Modern browser
- (Optional) Node.js or Python for serving files

Run locally (no build step)
- VS Code Live Server: open `index.html` → "Open with Live Server"
- Python (PowerShell / CMD):
  ```powershell
  python -m http.server 8000
  ```
  Then open http://localhost:8000

- Node (http-server via npx):
  ```powershell
  npx http-server -p 8000
  ```
  Then open http://localhost:8000

Optional: add a bundler (Parcel, Vite) if you want a dev server, HMR, or build output.

## Project layout (important files)

- index.html — app entry (loads `phaser.js` and `src/main.js`)
- phaser.js — bundled Phaser runtime
- src/main.js — bootstrap
- src/game/Game.js — main game class
- src/game/scenes/ — Phaser scenes (Boot, Preload, Office, UI, Pause)
- src/game/entities/ — Player, NPC, RemotePlayer
- src/game/map/ — TilemapLoader, ZoneManager
- src/game/input/KeyboardInput.js
- src/game/ui/ — ChatBox, Minimap, PlayerList
- src/launcher/ — Launcher, Lobby, Login, Settings scenes
- src/network/ — api.js, chatSocket.js, movementSocket.js, roomSocket.js
- src/state/GameState.js
- src/utils/ — config, constants, helpers
- assets/ — audio, maps (`office_map.tmj`), sprites, tilesets, ui
- styles/ui.css

## Development notes

- The project is served as static files; do not open `index.html` via file://.
- Check browser console for missing assets or socket connection errors.
- Map data is at `assets/maps/office_map.tmj`; update tile paths in `TilemapLoader.js` if moving assets.
- Network endpoints are configured in `src/utils/config.js` — update to match backend.

## Recommended checks before committing

- Remove any dev secrets from `src/utils/config.js` or `.env` files.
- Add a `package.json` and lockfile if introducing Node tooling.
- Use `.gitignore` (already present) to exclude node_modules, build outputs, and IDE files.

## Want help adding a build/dev setup?

I can add a minimal `package.json` and Parcel/Vite config and adapt imports to support bundling and HMR. Reply with "add bundler" to proceed.

## License

Add your preferred license here.