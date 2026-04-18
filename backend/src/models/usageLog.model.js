const pool = require("../config/db");

const UsageLogModel = {
  upsert: async ({ company_id, api_key_id, endpoint }) => {
    await pool.query(
      `INSERT INTO usage_logs (company_id, api_key_id, endpoint, request_count, updated_at)
       VALUES ($1, $2, $3, 1, NOW())
       ON CONFLICT (company_id, api_key_id, endpoint)
       DO UPDATE SET
         request_count = usage_logs.request_count + 1,
         updated_at    = NOW()`,
      [company_id, api_key_id, endpoint]
    );
  },

  findByCompany: async (company_id) => {
    const { rows } = await pool.query(
      `SELECT * FROM usage_logs
       WHERE company_id = $1
       ORDER BY request_count DESC`,
      [company_id]
    );
    return rows;
  },
};

module.exports = UsageLogModel;
