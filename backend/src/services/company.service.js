const { v4: uuidv4 } = require("uuid");
const CompanyModel = require("../models/company.model");
const ApiKeyModel  = require("../models/apiKey.model");
const PlanModel    = require("../models/plan.model");

function generateApiKey() {
  return "sk_" + uuidv4().replace(/-/g, "").substring(0, 32);
}

const CompanyService = {
  register: async ({ company_name, logo_url, plan_id = "plan_starter" }) => {
    if (!company_name) throw new Error("company_name is required");

    const plan = await PlanModel.findById(plan_id);
    if (!plan) throw new Error("Invalid plan_id");

    const company = await CompanyModel.create({ company_name, logo_url, plan_id });
    const apiKey  = await ApiKeyModel.create({ key: generateApiKey(), company_id: company.id });

    return { company, plan, api_key: apiKey };
  },

  getAll: async () => {
    return CompanyModel.findAll();
  },
};

module.exports = CompanyService;
