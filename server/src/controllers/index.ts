import { Router } from "express";
import { getGameState, getState, setCitySound, setDay, setDead, setMusic, setNight, setNotDead, setSoundVolume } from "./main";
import { Handler } from "./_types";
import { emit } from "../domains/ws";

export const router = Router();

const numId: Handler = (req, res, next) => {
  req.params.gameId = +req.params.gameId || 0;

  next();
};

const insertUpdate: Handler = (req, res, next) => {
  const gameId = +req.params?.gameId;

  if (!gameId) {
    res.status(422).send('gameId must be int').end()
    return;
  }

  res.on('close', async () => {
    const state = await getGameState(+gameId);

    emit('/games/' + gameId + '/state', 'update', state);
  });

  next();
};

router.use('/games/:gameId', numId);
router.get('/games/:gameId/state', getState);

router.use('/games/:gameId', insertUpdate);

router.post('/games/:gameId/day', setDay);
router.post('/games/:gameId/night', setNight);
router.post('/games/:gameId/city-sound', setCitySound);
router.post('/games/:gameId/music', setMusic);
router.put('/games/:gameId/volume', setSoundVolume);
router.put('/games/:gameId/dead/:userId', setDead);
router.put('/games/:gameId/nodead/:userId', setNotDead);