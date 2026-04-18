const router          = require("express").Router();
const CallController  = require("../controllers/call.controller");
const authenticate    = require("../middleware/auth");

router.post("/", authenticate, CallController.makeCall);

module.exports = router;
