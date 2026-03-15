const { buildUpdateQuery } = require('./queryBuilder');
const errors = require('./errors');

module.exports = { buildUpdateQuery, ...errors };
