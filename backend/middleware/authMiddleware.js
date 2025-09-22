const jwt = require('jsonwebtoken');
const User = require('../models/User'); // adjust path if needed

const authMiddleware = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({ msg: "Unauthorized, no token" });
    }

    const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ msg: "Invalid token" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user (fetch from DB if you need fresh role & info)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ msg: "User not found" });
    }

    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};

module.exports = authMiddleware;
