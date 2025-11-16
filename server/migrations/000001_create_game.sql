CREATE TABLE games (
  id SERIAL PRIMARY KEY,
  title VARCHAR NOT NULL,
  background TEXT NOT NULL,
  sound TEXT,
  sound_vol FLOAT NOT NULL DEFAULT 0.5
)