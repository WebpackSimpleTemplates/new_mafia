import { WebSocket } from "ws";

const sockets: { [path: string]: WebSocket[] } = {};

const trim = (path: string) => path.split('?')[0].split('/').filter((s) => !!s).join('/')

export const addSocket = (path: string, socket: WebSocket) => {
  const trimpath = '/' + trim(path);

  if (!sockets[trimpath]) {
    sockets[trimpath] = [];
  }

  sockets[trimpath].push(socket)
}

export const removeSocket = (path: string, socket: WebSocket) => {
  const trimpath = '/' + trim(path);

  if (!sockets[trimpath]) {
    return;
  }

  sockets[trimpath] = sockets[trimpath].filter((s) => s !== socket);

  if (sockets[trimpath].length === 0) {
    delete sockets[trimpath];
  }
}

export const emit = (path: string, event: string, data: object = {}) => {
  const trimpath = '/' + trim(path);

  if (!sockets[trimpath]) {
    return;
  }

  const strData = JSON.stringify({ ...data, event });

  for (const socket of sockets[trimpath]) {
    socket.send(strData);
  }
}