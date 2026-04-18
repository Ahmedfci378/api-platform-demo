const pool = require("../config/db");

const PlanModel = {
  findAll: async () => {
    const { rows } = await pool.query(
      "SELECT * FROM plans ORDER BY price ASC"
    );
    return rows;
  },

  findById: async (id) => {
    const { rows } = await pool.query(
      "SELECT * FROM plans WHERE id = $1",
      [id]
    );
    return rows[0] || null;
  },
};

module.exports = PlanModel;
