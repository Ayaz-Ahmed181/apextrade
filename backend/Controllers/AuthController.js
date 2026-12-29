const User = require("../model/UserModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { createSecretToken } = require("../util/SecretToken");
const { STARTER_HOLDINGS, STARTER_POSITIONS } = require("../util/starterData");
const bcrypt = require("bcryptjs");
const sameSite = process.env.COOKIE_SAMESITE || "lax";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" || sameSite === "none",
  sameSite,
};
const sessionOptions = { ...cookieOptions, maxAge: 3 * 24 * 60 * 60 * 1000 };

module.exports.Signup = async (req, res) => {
  try {
    const { email, username, password } = req.body || {};
    if (![email, username, password].every(value => typeof value === "string" && value.trim())) {
      return res.status(400).json({
        message: "Email, username, and password are required",
        success: false,
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
        success: false,
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "Email or username already registered" });
    }

    const user = await User.create({
      email: normalizedEmail,
      password,
      username: normalizedUsername,
    });

    try {
      await Promise.all([
        HoldingsModel.insertMany(
          STARTER_HOLDINGS.map((item) => ({ ...item, owner: user._id }))
        ),
        PositionsModel.insertMany(
          STARTER_POSITIONS.map((item) => ({ ...item, owner: user._id }))
        ),
      ]);
    } catch (seedError) {
      await User.deleteOne({ _id: user._id });
      throw seedError;
    }

    const token = createSecretToken(user._id);

    res.cookie("token", token, sessionOptions);

    res.status(201).json({
      message: "User signed up successfully",
      success: true,
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Email or username already registered" });
    }
    res.status(500).json({ success: false, message: "Signup failed" });
  }
};



module.exports.Login = async (req, res) => {
  try {
    const { email, username, password } = req.body || {};
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const normalizedUsername = typeof username === "string" ? username.trim() : "";

    if ((!normalizedEmail && !normalizedUsername) || typeof password !== "string" || !password) {
      return res.status(400).json({
        message: "Email or username and password are required",
        success: false,
      });
    }

    const user = await User.findOne(
      normalizedEmail ? { email: normalizedEmail } : { username: normalizedUsername }
    );
    if (!user) {
      return res.status(404).json({
        message: "User not found. Please sign up first.",
        success: false,
        shouldSignup: true,
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Incorrect password",
        success: false,
      });
    }

    const token = createSecretToken(user._id);

    res.cookie("token", token, sessionOptions);

    res.status(200).json({
      message: "User logged in successfully",
      success: true,
      user: {
        _id: user._id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

module.exports.Logout = (req, res) => {
  res.clearCookie("token", cookieOptions);

  res.status(200).json({
    message: "User logged out successfully",
    success: true,
  });
};

module.exports.Me = (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      _id: req.user._id,
      email: req.user.email,
      username: req.user.username,
    },
  });
};
