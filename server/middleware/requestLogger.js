import { logger } from '../lib/logger.js'

export function requestLogger(req, res, next) {
  const startedAt = Date.now()

  res.on('finish', () => {
    logger.info('http', `${req.method} ${req.originalUrl}`, {
      status: res.statusCode,
      duration_ms: Date.now() - startedAt,
    })
  })

  next()
}
