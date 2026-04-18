const CompanyService = require("../services/company.service");

const CompanyController = {
  register: async (req, res) => {
    try {
      const result = await CompanyService.register(req.body);
      res.status(201).json({ message: "Company registered successfully", ...result });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  getAll: async (req, res) => {
    try {
      const companies = await CompanyService.getAll();
      res.json({ companies });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = CompanyController;
