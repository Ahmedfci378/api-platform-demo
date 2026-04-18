const router          = require("express").Router();
const PlanController  = require("../controllers/plan.controller");

router.get("/", PlanController.getAll);

module.exports = router;
