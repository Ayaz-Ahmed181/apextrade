const { Signup, Login, Logout, Me } = require("../Controllers/AuthController");
const { verifyUser } = require("../Middlewares/AuthMiddleware");
const router = require("express").Router();

router.post("/signup", Signup);

router.post("/login", Login);

router.post("/logout", Logout);

router.get("/me", verifyUser, Me);

module.exports = router;