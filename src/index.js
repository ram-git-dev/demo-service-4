const express = require('express');

const { Pool } = require('pg');



const app = express();
const PORT = process.env.PORT || 3000;


// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});




app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'demo-service-4' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to demo-service-4',
    description: 'demo-service-4'
  });
});


// Database test endpoint
app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ database: 'connected', time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ database: 'error', message: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`demo-service-4 listening on port ${PORT}`);
});
