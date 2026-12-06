// Async route errors ko global error handler tak pahunchata hai
module.exports = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);