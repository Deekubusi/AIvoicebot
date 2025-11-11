const express = require("express");
const cors = require("cors");
const { port, host } = require("./config/env");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", require("./routes"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(port, host, () => {
  console.log(`✅ Server running at http://${host}:${port}`);
});
