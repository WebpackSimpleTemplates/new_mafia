import { Router } from "mediasoup/types";
import { createWorker } from 'mediasoup';
import os from 'os'

const config = {
  app: {
    peerStaleTime: 15000,
  },
  worker: {
    rtcMinPort: 40000,
    rtcMaxPort: 41000,
    logLevel: 'debug',
    logTags: [
      'info',
      'ice',
      'dtls',
      'rtp',
      'srtp',
      'rtcp',
      // 'rtx',
      // 'bwe',
      // 'score',
      // 'simulcast',
      // 'svc'
    ],
  },
  router: {
    mediaCodecs: [
      {
        kind: 'audio',
        mimeType: 'audio/opus',
        clockRate: 48000,
        channels: 2
      },
      {
        kind         : 'video',
        mimeType     : 'video/VP9',
        clockRate    : 90000,
        parameters:
          {
            'x-google-start-bitrate': 1000
          }
      },
      {
        kind: 'video',
        mimeType: 'video/VP8',
        clockRate: 90000,
        parameters:
          {
            'x-google-start-bitrate': 1000
          }
      },
      {
        kind: 'video',
        mimeType: 'video/h264',
        clockRate: 90000,
        parameters: {
          'packetization-mode': 1,
          'profile-level-id': '4d0032',
          'level-asymmetry-allowed': 1,
          //						  'x-google-start-bitrate'  : 1000
        },
      },
      {
        kind: 'video',
        mimeType: 'video/h264',
        clockRate: 90000,
        parameters: {
          'packetization-mode': 1,
          'profile-level-id': '42e01f',
          'level-asymmetry-allowed': 1,
          //						  'x-google-start-bitrate'  : 1000
        },
      },
    ],
  },

  // rtp listenIps are the most important thing, below. you'll need
  // to set these appropriately for your network for the demo to
  // run anywhere but on 192.168.4.156
  webRtcTransport: {
    bitRate: 300000,
    listenIps: [
      { ip: process.env.LOCALIP, announcedIp: process.env.ANNOUNCEDIP },
      { ip: process.env.LOCALIP, announcedIp: process.env.LOCALIP },
      // { ip: "5.35.26.220", announcedIp: null },
      // { ip: '10.10.23.101', announcedIp: null },
    ],
    initialAvailableOutgoingBitrate: 800000,
  },
  plainRtpTransport: {
    listenIp: { ip: process.env.LOCALIP, announcedIp: process.env.ANNOUNCEDIP },
  }
}

let routers: Router[] = [];

export const getRouter = () => routers[Math.random() * routers.length >> 0];

async function initMediaRouter() {
  const worker = await createWorker({
    logLevel: (config.worker as any).logLevel,
    logTags: (config.worker as any).logTags,
    rtcMinPort: config.worker.rtcMinPort,
    rtcMaxPort: config.worker.rtcMaxPort,
  });

  worker.on('died', async () => {
    console.error('mediasoup worker died (this should never happen)');
    process.exit(1);
  });

  return await worker.createRouter({
    mediaCodecs: (config.router as any).mediaCodecs
  });
}

export async function initMediaRouters() {
  routers = await Promise.all(new Array(os.cpus().length).fill(null).map(initMediaRouter));
}