const pool = require("../config/db");

const CallModel = {
  create: async ({ company_id, api_key_id, to_number, from_number, status, duration }) => {
    const { rows } = await pool.query(
      `INSERT INTO calls (company_id, api_key_id, to_number, from_number, status, duration)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [company_id, api_key_id, to_number, from_number, status, duration]
    );
    return rows[0];
  },

  countByCompany: async (company_id) => {
    const { rows } = await pool.query(
      "SELECT COUNT(*) AS count FROM calls WHERE company_id = $1",
      [company_id]
    );
    return parseInt(rows[0].count);
  },

  statsByCompany: async (company_id) => {
    const { rows } = await pool.query(
      `SELECT
         COUNT(*) AS total_calls,
         COUNT(*) FILTER (WHERE status = 'completed') AS completed_calls,
         COUNT(*) FILTER (WHERE status = 'failed')    AS failed_calls,
         COALESCE(SUM(duration), 0)                   AS total_duration_seconds
       FROM calls
       WHERE company_id = $1`,
      [company_id]
    );
    return rows[0];
  },

  recentByCompany: async (company_id, limit = 10) => {
    const { rows } = await pool.query(
      `SELECT * FROM calls
       WHERE company_id = $1
       ORDER BY created_at DESC
       LIMIT $2`,
      [company_id, limit]
    );
    return rows;
  },
};

module.exports = CallModel;
