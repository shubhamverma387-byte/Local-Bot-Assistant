# Local Bot Assistant

This is the exported source code for the Local Bot Assistant project.

## Tech stack
- React + TypeScript (frontend)
- Node.js + Express (backend)
- OpenAI-compatible chat integration
- PostgreSQL/Drizzle-related configuration

## Run locally
1. Install Node.js 20 or newer.
2. Open a terminal in this project folder.
3. Run: `npm install`
4. Configure the environment variables required by the chat integration and database (see `server/replit_integrations/chat/routes.ts` and `server/db.ts`).
5. Run: `npm run dev`
6. Open the local URL printed in the terminal (the Replit config used port 5000).

Note: The exported project references Replit-provided AI integration environment variables. Those credentials are not included in this source export, so AI chat may not work outside Replit until you configure a compatible API key/base URL. Do not publish API keys or passwords to GitHub/LinkedIn.

## Build
- `npm run build`
- `npm start`
