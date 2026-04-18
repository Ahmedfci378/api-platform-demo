const router             = require("express").Router();
const CompanyController  = require("../controllers/company.controller");

router.post("/register", CompanyController.register);
router.get("/companies", CompanyController.getAll);

module.exports = router;
