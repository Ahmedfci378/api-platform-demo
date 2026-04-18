const ApiKeyModel  = require("../models/apiKey.model");
const CompanyModel = require("../models/company.model");

const authenticate = async (req, res, next) => {
  const key = req.headers["x-api-key"];

  if (!key) {
    return res.status(401).json({ error: "Missing x-api-key header" });
  }

  const apiKey = await ApiKeyModel.findByKey(key);
  if (!apiKey) {
    return res.status(403).json({ error: "Invalid or revoked API key" });
  }

  const company = await CompanyModel.findById(apiKey.company_id);
  if (!company) {
    return res.status(403).json({ error: "Company not found" });
  }

  req.apiKey  = apiKey;
  req.company = company;
  next();
};

module.exports = authenticate;
