import { createServer } from 'http';
import express from 'express';
import { WebSocketServer } from 'ws';

const app = express();
app.get('/health', (_req, res) => res.json({ ok: true, name: 'NPC Island server' }));
const httpServer = createServer(app);
const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
const allowed = new Set(['RAIN', 'STORM', 'NIGHT', 'SUNNY', 'SNOW', 'METEOR', 'FLOOD', 'ZOMBIE', 'RESET']);
const lastEvent = new Map();

function sendAll(payload) {
  const encoded = JSON.stringify(payload);
  for (const client of wss.clients) if (client.readyState === 1) client.send(encoded);
}
wss.on('connection', socket => {
  socket.send(JSON.stringify({ type: 'STATUS', connected: true }));
  socket.on('message', buffer => {
    try {
      const data = JSON.parse(buffer.toString());
      if (data.type !== 'EVENT' || !allowed.has(data.event)) return;
      const source = String(data.source || 'dashboard').slice(0, 24);
      const now = Date.now();
      if (now - (lastEvent.get(source) || 0) < 350) return;
      lastEvent.set(source, now);
      sendAll({ type: 'EVENT', event: data.event, source, username: String(data.username || 'Admin').slice(0, 24), at: now });
    } catch { /* Ignore invalid messages. */ }
  });
});
const port = process.env.PORT || 3001;
httpServer.listen(port, () => console.log(`WebSocket server ready at ws://localhost:${port}/ws`));