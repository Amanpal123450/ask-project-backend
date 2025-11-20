const jwt = require("jsonwebtoken");
const User = require("../models/uesr");
require("dotenv").config();

const SECRET = process.env.JWT_SECRET;

if (!SECRET) {
  throw new Error("SECRET_KEY is not defined in .env file");
}

const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // ⭐ IMPORTANT FIX: YOUR PAYLOAD = { user: { id: ... } }
    const decoded = jwt.verify(token, SECRET);

    const userId = decoded.user?.id;  // << FIXED

    if (!userId) {
      return res.status(401).json({ message: "Invalid token structure" });
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();

  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }
    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Malformed token" });
    }
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { auth };
