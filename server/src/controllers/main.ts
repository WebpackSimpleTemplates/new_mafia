import { db } from "../domains/db";
import { Handler } from "./_types";

export async function getGameState(gameId: number) {
  const { rows: [game] } = await db.query(`SELECT id, title, background, sound, sound_vol FROM games WHERE id = $1`, [gameId]);

  if (!game) {
    return null;
  }

  return {
    ...game
  };
}

export const getState: Handler = async (req, res) => {
  const { gameId } = req.params;

  const game = await getGameState(gameId);

  if (!game) {
    res.status(404).send('Game not found').end();
    return;
  }

  res.json(game);
}

export const setDay: Handler = async (req, res) => {
  const { gameId } = req.params;
  
  await db.query(`UPDATE games SET background = '/uploads/day.jpg' WHERE id = $1`, [gameId]);

  res.status(204).end();
}

export const setNight: Handler = async (req, res) => {
  const { gameId } = req.params;
  
  await db.query(`UPDATE games SET background = '/uploads/night.jpg' WHERE id = $1`, [gameId]);

  res.status(204).end();
}