const { handleApiRequest } = require('../lib/server-api');

module.exports = (req, res) => handleApiRequest(req, res, '/api/session');
