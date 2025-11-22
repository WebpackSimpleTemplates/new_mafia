export type User = {
  id: number,
  email: string,
  username: string,
  avatar: string,
  order_seq: number,
  image_status?: string,
}

export type GameState = {
  id: number,
  title: string,
  background: string,
  sound?: string,
  sound_vol: number,
  gamers: User[],
};