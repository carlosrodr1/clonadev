export const logger = {
  info(scope, message, meta = {}) {
    console.log(JSON.stringify({ level: 'info', scope, message, ...meta }))
  },
  error(scope, message, meta = {}) {
    console.error(JSON.stringify({ level: 'error', scope, message, ...meta }))
  },
}
