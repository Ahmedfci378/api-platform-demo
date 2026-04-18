const PlanService = require("../services/plan.service");

const PlanController = {
  getAll: async (req, res) => {
    try {
      const plans = await PlanService.getAll();
      res.json({ plans });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = PlanController;
