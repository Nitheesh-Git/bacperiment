const { Pool } = require("pg");

// Create a connection pool to PostgreSQL
// This allows multiple queries to run simultaneously
const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "postgres",  // Change to your postgres password if different
  database: "bacperiment_db",
  port: 5432,
});

// Log connection errors
pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
});

module.exports = pool;
