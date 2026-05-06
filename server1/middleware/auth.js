const jwt = require("jsonwebtoken");
const SECRET = "REDACTED";

const generateToken = (user) => {
  return jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: "24h" });
};

const verifyToken = (req, res, next) => {
  const auth = req.headers["authorization"];
  const token = auth && auth.split(" ")[1];
  if (!token) return res.status(401).json({ message: "נדרש token" });

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(403).json({ message: "token לא תקין" });
  }
};

module.exports = { generateToken, verifyToken };
