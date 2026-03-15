const logger = require('./logger');

function initMonitoring() {
  if (!process.env.SENTRY_DSN) {
    logger.debug('Sentry DSN not configured, error monitoring disabled');
    return;
  }

  try {
    const Sentry = require('@sentry/node');
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      environment: process.env.NODE_ENV || 'development',
      release: process.env.npm_package_version || '1.0.0',
      tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    });
    logger.info('Sentry error monitoring initialized');
  } catch (err) {
    logger.warn({ err }, 'Failed to initialize Sentry');
  }
}

module.exports = { initMonitoring };
