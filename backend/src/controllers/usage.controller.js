const UsageService = require("../services/usage.service");

const UsageController = {
  getUsage: async (req, res) => {
    try {
      const data = await UsageService.getUsage(req.company, req.apiKey);
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = UsageController;
