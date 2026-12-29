require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../model/UserModel");

/**
 * Verifies the httpOnly JWT "token" cookie and attaches the authenticated user
 * (excluding password) to req.user. Rejects unauthenticated requests with 401.
 */
module.exports.verifyUser = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in.",
      });
    }

    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User no longer exists.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};
