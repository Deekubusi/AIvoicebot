const admin = require("firebase-admin");
const path = require("path");

// Path to your downloaded Firebase JSON key
// Make sure you place the file at: /voicebot/serviceAccountKey.json
const serviceAccount = require(path.join(__dirname, "../servicekey.json"));

// Initialize Firebase Admin SDK using the JSON file
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  console.log("✅ Firebase Admin initialized successfully (using JSON key)");
}

const db = admin.firestore();

module.exports = { admin, db };
