const { admin } = require("../config/firebase");

async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const match = authHeader.match(/^Bearer (.+)$/i);
    if (!match) return res.status(401).json({ error: "Missing Bearer token" });

    const idToken = match[1];
    const decoded = await admin.auth().verifyIdToken(idToken);

    // attach user context
    req.user = { uid: decoded.uid, email: decoded.email || null, claims: decoded };
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid/expired token", details: err.message });
  }
}

module.exports = verifyFirebaseToken;
