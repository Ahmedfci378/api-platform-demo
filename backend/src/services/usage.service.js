const CallModel     = require("../models/call.model");
const ApiKeyModel   = require("../models/apiKey.model");
const PlanModel     = require("../models/plan.model");
const UsageLogModel = require("../models/usageLog.model");

const UsageService = {
  getUsage: async (company, apiKey) => {
    const [plan, callStats, recentCalls, usageLogs, allKeys] = await Promise.all([
      PlanModel.findById(company.plan_id),
      CallModel.statsByCompany(company.id),
      CallModel.recentByCompany(company.id, 10),
      UsageLogModel.findByCompany(company.id),
      ApiKeyModel.findByCompany(company.id),
    ]);

    const activeKeys = allKeys.filter((k) => k.status === "active").length;

    await UsageLogModel.upsert({
      company_id:  company.id,
      api_key_id:  apiKey.id,
      endpoint:    "GET /usage",
    });

    return {
      company,
      plan,
      stats: {
        total_calls:            parseInt(callStats.total_calls),
        completed_calls:        parseInt(callStats.completed_calls),
        failed_calls:           parseInt(callStats.failed_calls),
        total_duration_seconds: parseInt(callStats.total_duration_seconds),
        calls_remaining:        plan.call_limit - parseInt(callStats.total_calls),
        total_api_keys:         allKeys.length,
        active_keys:            activeKeys,
      },
      usage_logs:   usageLogs,
      recent_calls: recentCalls,
    };
  },
};

module.exports = UsageService;
