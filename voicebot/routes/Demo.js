const router = require("express").Router();
const auth = require("../middleware/auth");
const Demo = require("../controller/Demo");

router.get("/health", (req, res) => res.json({ ok: true }));     // public
router.get("/me", auth, Demo.health);                              // protected
router.post("/test", auth, Demo.writeTest);                        // protected

module.exports = router;
