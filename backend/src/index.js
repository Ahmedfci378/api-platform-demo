require("dotenv").config();

const express      = require("express");
const cors         = require("cors");
const errorHandler = require("./middleware/errorHandler");

// ─── Routes ───────────────────────────────────────────────────────────────────
const planRoutes    = require("./routes/plan.routes");
const companyRoutes = require("./routes/company.routes");
const apiKeyRoutes  = require("./routes/apiKey.routes");
const callRoutes    = require("./routes/call.routes");
const usageRoutes   = require("./routes/usage.routes");

// ─── App ──────────────────────────────────────────────────────────────────────
const app = express();
app.use(cors());
app.use(express.json());

// ─── Mount Routes ─────────────────────────────────────────────────────────────
app.use("/plans",     planRoutes);
app.use("/",          companyRoutes);   // POST /register  &  GET /companies
app.use("/api-keys",  apiKeyRoutes);
app.use("/call",      callRoutes);
app.use("/usage",     usageRoutes);

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`\nAPI Platform backend running on http://localhost:${PORT}`);
  console.log("─────────────────────────────────────────");
  console.log("  GET    /plans");
  console.log("  POST   /register");
  console.log("  GET    /companies");
  console.log("  GET    /api-keys       (x-api-key)");
  console.log("  POST   /api-keys       (x-api-key)");
  console.log("  DELETE /api-keys/:id   (x-api-key)");
  console.log("  POST   /call           (x-api-key)");
  console.log("  GET    /usage          (x-api-key)");
  console.log("─────────────────────────────────────────\n");
});
