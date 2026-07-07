import pool from './config/db.js';
import postRoutes from './routes/posts.js';
import authRoutes from './routes/auth.js';

const check = async () => {
  console.log('postRoutes stack:', postRoutes.stack?.map(s => ({ path: s.route?.path, methods: s.route?.methods })));
  console.log('authRoutes stack:', authRoutes.stack?.map(s => ({ path: s.route?.path, methods: s.route?.methods })));
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query("SHOW TABLES LIKE 'posts'");
    console.log('posts table exists:', rows.length > 0, rows);
    if (rows.length > 0) {
      const cols = await conn.query('SHOW COLUMNS FROM posts');
      console.log('posts columns:');
      cols.forEach((c) => console.log(`- ${c.Field} ${c.Type}`));
    }
    conn.release();
  } catch (err) {
    console.error('DB check error:', err);
  }
};

check();
