import http from 'node:http';
import app from './app.js';
import { Server as SocketIOServer } from 'socket.io';
import { env } from './config/env.js';
import { prisma } from './lib/prisma.js';
import { redis } from './lib/redis.js';


const server = http.createServer(app);
const io = new SocketIOServer(server, {
    cors: {
        origin: env.CLIENT_URL,
    },
});

io.on('connection', (socket) => {
  socket.emit('connected', { message: 'StockRoom live updates ready' });
});

server.listen(env.PORT, () => {
  console.log(`[api] listening on http://localhost:${env.PORT}`);
});

async function shutdown() {
  server.close();
  await prisma.$disconnect();
  redis.disconnect();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
