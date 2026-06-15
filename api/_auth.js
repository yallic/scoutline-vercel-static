function isAuthorized(req) {
  const password = process.env.SCOUTLINE_PASSWORD;

  if (!password) {
    return true;
  }

  return req.headers["x-scoutline-password"] === password;
}

function requireAuth(req, res) {
  if (isAuthorized(req)) {
    return true;
  }

  res.status(401).json({ message: "Yetkisiz istek." });
  return false;
}

module.exports = { requireAuth };
