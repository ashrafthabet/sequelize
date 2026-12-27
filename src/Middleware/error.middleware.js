import { UniqueConstraintError, ForeignKeyConstraintError, ValidationError } from 'sequelize';

// A1 also requires handling validation errors.
// Express 5 forwards rejected async route handlers to this middleware.
export function globalErrMiddleware(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({ message: 'Email already exists.' });
  }
  if (err instanceof ForeignKeyConstraintError) {
    return res.status(400).json({ message: 'Referenced user or post does not exist.' });
  }
  if (err instanceof ValidationError) {
    return res.status(400).json({
      message: 'Validation failed.',
      errors: err.errors.length ? err.errors.map(error => error.message) : [err.message],
    });
  }
  if (err.status === 400) {
    return res.status(400).json({ message: 'Invalid request body.' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Internal server error.' });
}
