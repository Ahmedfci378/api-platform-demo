require("dotenv").config();
const pool = require("../config/db");

const seed = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(`
      INSERT INTO plans (id, name, call_limit, price) VALUES
        ('plan_starter',    'Starter',    100,   0),
        ('plan_pro',        'Pro',        1000,  49),
        ('plan_enterprise', 'Enterprise', 10000, 199)
      ON CONFLICT (id) DO NOTHING;
    `);

    await client.query("COMMIT");
    console.log("Seed completed: plans inserted.");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Seed failed:", err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
};

seed();
