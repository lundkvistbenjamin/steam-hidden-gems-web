import express from 'express';
import pg from 'pg';
import 'dotenv/config';

const { Pool } = pg;
const app = express();
const PORT = 5000;

const pool = new Pool({
    host: process.env.SUPABASE_DB_HOST,
    database: process.env.SUPABASE_DB_NAME,
    user: process.env.SUPABASE_DB_USER,
    password: process.env.SUPABASE_DB_PASSWORD,
    port: process.env.SUPABASE_DB_PORT ? parseInt(process.env.SUPABASE_DB_PORT, 10) : 5432,
    ssl: {
        rejectUnauthorized: false // REQUIRED for Supabase connections
    }
});

// Backend Route
app.get('/api/gems', async (req, res) => {
    try {
        const query = `
      SELECT 
          app_id,
          name, 
          developer,
          positive_reviews_pct, 
          total_reviews, 
          ccu,
          ROUND((price_cents / 100.0)::numeric, 2) AS price,
          ROUND(
              (
                  (positive_reviews_pct * 2.0) 
                  - (total_reviews * 0.003) 
                  + (LN(ccu + 1) * 3.0)
              )::numeric, 
              2
          ) AS gem_score
      FROM games 
      WHERE positive_reviews_pct >= 95 
        AND total_reviews BETWEEN 500 AND 20000
        AND ccu >= 10
      ORDER BY gem_score DESC
      LIMIT 50;
    `;
        const { rows } = await pool.query(query);
        return res.json(rows);
    } catch (err) {
        console.error('DATABASE ERROR:', err.message);
        return res.status(500).json({ error: err.message });
    }
});

// ONLY listen on a port locally if NOT in production. 
// Vercel will handle this automatically in the cloud.
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Backend API engine running natively at http://localhost:${PORT}`);
    });
}

export default app;