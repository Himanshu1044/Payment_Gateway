import pg from 'pg'
import dotenv from 'dotenv';

dotenv.config();

const db = new pg.Client({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

db.connect()
    .then(() => console.log('Connected with Database...'))
    .catch((err) => console.log('Error Connecting with Database', err));

export default db;