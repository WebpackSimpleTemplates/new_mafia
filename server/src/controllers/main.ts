import { db } from "../domains/db";
import { Handler } from "./_types";

export async function getGameState(gameId: number) {
  const [game, gamers] = await Promise.all([
    db.query(`SELECT id, title, background, sound, sound_vol FROM games WHERE id = $1`, [gameId]).then((r) => r.rows[0]),
    db.query(`SELECT u.id, u.username, u.email, u.avatar, g.order_seq, g.image_status FROM users u JOIN gamers g ON g.user_id = u.id WHERE g.game_id = $1`, [gameId]).then((r) => r.rows),
  ]);

  if (!game) {
    return null;
  }

  return {
    ...game,
    gamers,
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

export const setMusic: Handler = async (req, res) => {
  const { gameId } = req.params;

  await db.query(`UPDATE games SET sound = '/uploads/music.mp3' WHERE id = $1`, [gameId]);

  res.status(204).end();
}

export const setCitySound: Handler = async (req, res) => {
  const { gameId } = req.params;

  await db.query(`UPDATE games SET sound = '/uploads/city.mp3' WHERE id = $1`, [gameId]);

  res.status(204).end();
}

export const setSoundVolume: Handler = async (req, res) => {
  const { gameId } = req.params;
  const { volume } = req.body;

  await db.query(`UPDATE games SET sound_vol = $2 WHERE id = $1`, [gameId, +(volume || 0)]);

  res.status(204).end();
};

export const setDead: Handler = async (req, res) => {
  const { gameId, userId } = req.params;

  await db.query(`UPDATE gamers SET image_status = '/uploads/dead.png' WHERE game_id = $1 AND user_id = $2`, [gameId, +(userId || 0)]);

  res.status(204).end();
}

export const setNotDead: Handler = async (req, res) => {
  const { gameId, userId } = req.params;

  await db.query(`UPDATE gamers SET image_status = NULL WHERE game_id = $1 AND user_id = $2`, [gameId, +(userId || 0)]);

  res.status(204).end();
}