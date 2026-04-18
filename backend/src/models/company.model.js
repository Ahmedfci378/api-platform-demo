const pool = require("../config/db");

const CompanyModel = {
  create: async ({ company_name, logo_url, plan_id }) => {
    const { rows } = await pool.query(
      `INSERT INTO companies (company_name, logo_url, plan_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [company_name, logo_url || null, plan_id]
    );
    return rows[0];
  },

  findById: async (id) => {
    const { rows } = await pool.query(
      "SELECT * FROM companies WHERE id = $1",
      [id]
    );
    return rows[0] || null;
  },

  findAll: async () => {
    const { rows } = await pool.query(
      `SELECT c.*, p.name AS plan_name, p.call_limit, p.price,
              COUNT(DISTINCT k.id) AS keys_count,
              COUNT(DISTINCT ca.id) AS total_calls
       FROM companies c
       LEFT JOIN plans p ON c.plan_id = p.id
       LEFT JOIN api_keys k ON k.company_id = c.id
       LEFT JOIN calls ca ON ca.company_id = c.id
       GROUP BY c.id, p.name, p.call_limit, p.price
       ORDER BY c.created_at DESC`
    );
    return rows;
  },
};

module.exports = CompanyModel;
