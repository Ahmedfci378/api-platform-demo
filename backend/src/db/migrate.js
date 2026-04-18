require("dotenv").config();
const pool = require("../config/db");

const createTables = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(`
      CREATE TABLE IF NOT EXISTS plans (
        id          VARCHAR(50) PRIMARY KEY,
        name        VARCHAR(100) NOT NULL,
        call_limit  INTEGER NOT NULL,
        price       NUMERIC(10,2) NOT NULL DEFAULT 0,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS companies (
        id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        company_name  VARCHAR(255) NOT NULL,
        logo_url      TEXT,
        plan_id       VARCHAR(50) NOT NULL REFERENCES plans(id),
        created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS api_keys (
        id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        key         VARCHAR(64) UNIQUE NOT NULL,
        company_id  UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
        status      VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
        created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS calls (
        id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        company_id   UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
        api_key_id   UUID NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
        to_number    VARCHAR(50) NOT NULL,
        from_number  VARCHAR(50) NOT NULL,
        status       VARCHAR(20) NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'failed')),
        duration     INTEGER,
        created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS usage_logs (
        id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        company_id     UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
        api_key_id     UUID NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
        endpoint       VARCHAR(100) NOT NULL,
        request_count  INTEGER NOT NULL DEFAULT 1,
        created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        UNIQUE (company_id, api_key_id, endpoint)
      );
    `);

    // Indexes for frequent lookups
    await client.query(`CREATE INDEX IF NOT EXISTS idx_api_keys_key        ON api_keys (key);`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_api_keys_company    ON api_keys (company_id);`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_calls_company       ON calls (company_id);`);
    await client.query(`CREATE INDEX IF NOT EXISTS idx_usage_company       ON usage_logs (company_id);`);

    await client.query("COMMIT");
    console.log("Migration completed successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
};

createTables();
