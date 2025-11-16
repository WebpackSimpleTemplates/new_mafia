import pg from 'pg';

export const db = new pg.Client(process.env.DATABASE_URL);