const PlanModel = require("../models/plan.model");

const PlanService = {
  getAll: async () => {
    return PlanModel.findAll();
  },

  getById: async (id) => {
    const plan = await PlanModel.findById(id);
    if (!plan) throw new Error("Plan not found");
    return plan;
  },
};

module.exports = PlanService;
