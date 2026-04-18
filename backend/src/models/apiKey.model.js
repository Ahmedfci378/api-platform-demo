const pool = require("../config/db");

const ApiKeyModel = {
  create: async ({ key, company_id }) => {
    const { rows } = await pool.query(
      `INSERT INTO api_keys (key, company_id)
       VALUES ($1, $2)
       RETURNING *`,
      [key, company_id]
    );
    return rows[0];
  },

  findByKey: async (key) => {
    const { rows } = await pool.query(
      "SELECT * FROM api_keys WHERE key = $1 AND status = 'active'",
      [key]
    );
    return rows[0] || null;
  },

  findById: async (id) => {
    const { rows } = await pool.query(
      "SELECT * FROM api_keys WHERE id = $1",
      [id]
    );
    return rows[0] || null;
  },

  findByCompany: async (company_id) => {
    const { rows } = await pool.query(
      "SELECT * FROM api_keys WHERE company_id = $1 ORDER BY created_at DESC",
      [company_id]
    );
    return rows;
  },

  revoke: async (id) => {
    const { rows } = await pool.query(
      "UPDATE api_keys SET status = 'revoked' WHERE id = $1 RETURNING *",
      [id]
    );
    return rows[0] || null;
  },
};

module.exports = ApiKeyModel;
