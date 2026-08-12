// ── Standard API response helpers ─────────────────────────

const ok = (res, data = {}, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({ success: true, message, data });
};

const created = (res, data = {}, message = 'Created successfully') => {
  return ok(res, data, message, 201);
};

const badRequest = (res, message = 'Bad request') => {
  return res.status(400).json({ success: false, message });
};

const notFound = (res, message = 'Not found') => {
  return res.status(404).json({ success: false, message });
};

const serverError = (res, err, fallback = 'Something went wrong') => {
  console.error(err);
  return res.status(500).json({ success: false, message: fallback });
};

module.exports = { ok, created, badRequest, notFound, serverError };
