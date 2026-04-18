const router           = require("express").Router();
const UsageController  = require("../controllers/usage.controller");
const authenticate     = require("../middleware/auth");

router.get("/", authenticate, UsageController.getUsage);

module.exports = router;
