const axios = require("axios");
const { webApiKey } = require("../config/env");

exports.signup = async (req, res) => {
  try {
    const { admin } = require("../config/firebase");
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const userRecord = await admin.auth().createUser({ email, password });
    res.status(201).json({ ok: true, message: "User created successfully", uid: userRecord.uid, email: userRecord.email });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/** Email+Password login → returns ID token */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${webApiKey}`;
    const { data } = await axios.post(url, {
      email,
      password,
      returnSecureToken: true,
    });

    // data: { idToken, refreshToken, expiresIn, localId, email, registered }
    res.json({
      ok: true,
      idToken: data.idToken,
      refreshToken: data.refreshToken,
      expiresIn: data.expiresIn,
      uid: data.localId,
      email: data.email,
    });
  } catch (err) {
    const msg = err.response?.data?.error?.message || err.message;
    res.status(401).json({ error: msg });
  }
};

/** Refresh endpoint (optional): exchange refreshToken → new idToken */
// exports.refresh = async (req, res) => {
//   try {
//     const { refreshToken } = req.body;
//     if (!refreshToken) return res.status(400).json({ error: "refreshToken required" });

//     const url = `https://securetoken.googleapis.com/v1/token?key=${webApiKey}`;
//     const params = new URLSearchParams();
//     params.append("grant_type", "refresh_token");
//     params.append("refresh_token", refreshToken);

//     const { data } = await axios.post(url, params);
//     // data: { access_token, expires_in, token_type, refresh_token, id_token, user_id, project_id }
//     res.json({
//       ok: true,
//       idToken: data.id_token,
//       refreshToken: data.refresh_token,
//       expiresIn: data.expires_in,
//       uid: data.user_id,
//     });
//   } catch (err) {
//     const msg = err.response?.data?.error?.message || err.message;
//     res.status(401).json({ error: msg });
//   }
// };
