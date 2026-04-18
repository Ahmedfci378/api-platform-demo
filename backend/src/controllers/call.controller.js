const CallService = require("../services/call.service");

const CallController = {
  makeCall: async (req, res) => {
    try {
      const call = await CallService.makeCall(req.body, req.company, req.apiKey);
      res.status(201).json({ message: "Call initiated", call });
    } catch (err) {
      const status = err.status || 400;
      const body   = { error: err.message };
      if (err.limit) body.limit = err.limit;
      res.status(status).json(body);
    }
  },
};

module.exports = CallController;
