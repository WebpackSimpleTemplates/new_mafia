import { config } from 'dotenv';
config();

import express from 'express';
import cors from 'cors';
import { db } from './domains/db';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { addSocket, removeSocket } from './domains/ws';
import { initMediaRouters } from './domains/mediasoup';
import { resolve } from 'path';
import { mkdir } from 'fs/promises';
import { router } from './controllers';

async function main() {
  await db.connect();
  console.log('db connected');

  await initMediaRouters();
  console.log('media routers initialized');

  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use('/uploads', express.static(resolve(__dirname, '../uploads')));
  app.use('/api', router);
  await mkdir(resolve(__dirname, '../uploads')).catch(() => null);

  const server = createServer(app);

  const ws = new WebSocketServer({ server });

  ws.on('connection', (socket, req) => {
    addSocket(req.url.replace(/\/ws/, ''), socket);

    socket.on('close', () => removeSocket(req.url.replace(/\/ws/, ''), socket));
  });

  server.listen(3000, () => console.log('Server started: http://localhost:3000'));  
}

main();
