import http from 'node:http';
import express from 'express';
import { Server as SocketIOServer } from 'socket.io';
import { env } from './config/env.js';
import { prisma } from './lib/prisma.js';
import { redis } from './lib/redis.js';
import { apiV1Router } from './routes/index.js';

const app = express();
app.use(express.json());

app.use('/api/v1', apiV1Router);

const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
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
