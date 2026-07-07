import pool from './config/db.js';

const main = async () => {
  try {
    const conn = await pool.getConnection();
    const cols = await conn.query('SHOW COLUMNS FROM posts');
    console.log('posts table schema:');
    cols.forEach((col) => {
      console.log(`${col.Field}: ${col.Type}`);
    });
    conn.release();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

main();
