const router             = require("express").Router();
const ApiKeyController   = require("../controllers/apiKey.controller");
const authenticate       = require("../middleware/auth");

router.get("/",     authenticate, ApiKeyController.list);
router.post("/",    authenticate, ApiKeyController.create);
router.delete("/:id", authenticate, ApiKeyController.revoke);

module.exports = router;
