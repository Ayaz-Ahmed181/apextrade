const { Signup, Login, Logout, Me } = require("../Controllers/AuthController");
const { verifyUser } = require("../Middlewares/AuthMiddleware");
const router = require("express").Router();

// Register a new user, seed starter portfolio data, and issue a JWT cookie.
router.post("/signup", Signup);

// Authenticate an existing user by email/username and password.
router.post("/login", Login);

// Clear the authentication cookie.
router.post("/logout", Logout);

// Return the currently authenticated user (used by dashboard session guard).
router.get("/me", verifyUser, Me);

module.exports = router;