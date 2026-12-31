const { handleApiRequest } = require('../lib/server-api');

module.exports = function handler(req, res) {
  return handleApiRequest(req, res, '/api/admin-passcode');
};
