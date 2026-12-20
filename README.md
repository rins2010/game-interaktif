# CHAT CONTROLS THE WORLD — NPC Island

Starter web app: tropical island simulation populated by automatically roaming NPCs. There is no player-controlled character.

## Requirements
- Node.js 18+ (recommended)
- npm

## Run locally
1. Extract this folder.
2. Open a terminal in the project folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open `http://localhost:5173/dashboard`
6. Open the simulation at `http://localhost:5173/game`

The dashboard and game connect to a local WebSocket server at port 3001. Keep the terminal running.

## Included
- Procedural low-poly tropical island
- NPCs that roam automatically
- Observer camera (drag to rotate, scroll to zoom)
- Dashboard event controls
- Local chat-command simulator
- WebSocket event broadcast
- `/game` clean scene view suitable as a starting point for OBS Browser Source

## Commands
`RAIN`, `STORM`, `NIGHT`, `SUNNY`, `SNOW`, `METEOR`, `FLOOD`, `ZOMBIE`, `RESET`

## Important
This build uses a local simulator, not a TikTok connector. TikTok integration should only be added through a compatible, authorized event source and after checking current platform requirements. The local simulator is for development and testing.
