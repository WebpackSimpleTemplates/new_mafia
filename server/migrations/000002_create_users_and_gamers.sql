CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR NOT NULL UNIQUE,
  email VARCHAR NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  avatar TEXT NOT NULL
);


CREATE TABLE gamers (
  user_id INTEGER REFERENCES users (id),
  game_id INTEGER REFERENCES games (id),
  order_seq INTEGER NOT NULL,
  UNIQUE (game_id, user_id, order_seq)
)