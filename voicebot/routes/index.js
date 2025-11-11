const router = require("express").Router();
router.use("/demo", require("./demo"));
router.use("/auth", require("./auth"));
module.exports = router;
