const ApiKeyService = require("../services/apiKey.service");

const ApiKeyController = {
  list: async (req, res) => {
    try {
      const keys = await ApiKeyService.listByCompany(req.company.id, req.apiKey.id);
      res.json({ api_keys: keys });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const apiKey = await ApiKeyService.create(req.company.id, req.apiKey.id);
      res.status(201).json({ message: "API key generated", api_key: apiKey });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  revoke: async (req, res) => {
    try {
      const apiKey = await ApiKeyService.revoke(
        req.params.id,
        req.company.id,
        req.apiKey.key,
        req.apiKey.id
      );
      res.json({ message: "API key revoked", api_key: apiKey });
    } catch (err) {
      const status = err.message === "API key not found" ? 404 : 400;
      res.status(status).json({ error: err.message });
    }
  },
};

module.exports = ApiKeyController;
