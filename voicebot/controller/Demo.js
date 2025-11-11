const { db } = require("../config/firebase");

exports.health = (req, res) => {
  res.json({ ok: true, uid: req.user?.uid || null });
};

exports.writeTest = async (req, res) => {
  const ref = await db.collection("test").add({
    connected: true,
    uid: req.user.uid,
    at: new Date(),
  });
  res.json({ ok: true, id: ref.id });
};
