const { v4: uuidv4 } = require("uuid");
const ApiKeyModel  = require("../models/apiKey.model");
const UsageLogModel = require("../models/usageLog.model");

function generateApiKey() {
  return "sk_" + uuidv4().replace(/-/g, "").substring(0, 32);
}

const ApiKeyService = {
  listByCompany: async (company_id, callerKeyId) => {
    await UsageLogModel.upsert({ company_id, api_key_id: callerKeyId, endpoint: "GET /api-keys" });
    return ApiKeyModel.findByCompany(company_id);
  },

  create: async (company_id, callerKeyId) => {
    await UsageLogModel.upsert({ company_id, api_key_id: callerKeyId, endpoint: "POST /api-keys" });
    return ApiKeyModel.create({ key: generateApiKey(), company_id });
  },

  revoke: async (id, company_id, callerKey, callerKeyId) => {
    const target = await ApiKeyModel.findById(id);

    if (!target || target.company_id !== company_id) {
      throw new Error("API key not found");
    }
    if (target.key === callerKey) {
      throw new Error("Cannot revoke the key you are currently using");
    }

    await UsageLogModel.upsert({ company_id, api_key_id: callerKeyId, endpoint: "DELETE /api-keys/:id" });
    return ApiKeyModel.revoke(id);
  },
};

module.exports = ApiKeyService;
