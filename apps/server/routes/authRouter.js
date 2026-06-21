const express = require("express");
const passport = require("passport");
const authController = require("../controllers/authController");

// Create a new router
const router = express.Router();

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// GET / - Show home page
router.get("/", authController.getHomePage);

// GET /sign-up - Show sign-up form
router.get("/sign-up", authController.getSignUpForm);

// POST /sign-up - Handle sign-up form submission
router.post("/sign-up", authController.postSignUp);

// POST /log-in - Handle login form submission
// passport.authenticate() middleware:
// 1. Extracts username/password from request
// 2. Runs our LocalStrategy to validate
// 3. If valid, creates session cookie
// 4. Redirects based on success/failure
router.post(
  "/log-in",
  passport.authenticate("local", {
    successRedirect: "/",      // Go to home if login succeeds
    failureRedirect: "/",      // Go to home if login fails
    failureMessage: true,      // Allow error messages to be stored
  })
);

// GET /log-out - Destroy session and logout
router.get("/log-out", authController.getLogOut);

module.exports = router;
