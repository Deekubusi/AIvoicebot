const dotenv = require("dotenv");
const assert = require("assert");
dotenv.config();

const { PORT, HOST, FIREBASE_WEB_API_KEY } = process.env;

assert(PORT, "PORT required");
assert(HOST, "HOST required");
assert(FIREBASE_WEB_API_KEY, "FIREBASE_WEB_API_KEY required");

module.exports = {
  port: PORT,
  host: HOST,
  webApiKey: FIREBASE_WEB_API_KEY,
};
