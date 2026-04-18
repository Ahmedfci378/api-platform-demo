const CallModel    = require("../models/call.model");
const PlanModel    = require("../models/plan.model");
const UsageLogModel = require("../models/usageLog.model");

const CallService = {
  makeCall: async ({ to_number, from_number }, company, apiKey) => {
    if (!to_number || !from_number) {
      throw new Error("to_number and from_number are required");
    }

    const plan       = await PlanModel.findById(company.plan_id);
    const totalCalls = await CallModel.countByCompany(company.id);

    if (totalCalls >= plan.call_limit) {
      const err = new Error("Call limit reached for your plan");
      err.status = 429;
      err.limit  = plan.call_limit;
      throw err;
    }

    const status   = Math.random() > 0.15 ? "completed" : "failed";
    const duration = Math.floor(Math.random() * 120) + 10;

    const call = await CallModel.create({
      company_id:  company.id,
      api_key_id:  apiKey.id,
      to_number,
      from_number,
      status,
      duration,
    });

    await UsageLogModel.upsert({ company_id: company.id, api_key_id: apiKey.id, endpoint: "POST /call" });

    return call;
  },
};

module.exports = CallService;
