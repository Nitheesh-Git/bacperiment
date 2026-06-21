const bcrypt = require("bcryptjs");
const pool = require("../db/pool");

// ============================================
// AUTHENTICATION CONTROLLERS
// ============================================
// These functions handle the business logic
// for sign-up, login, and logout

// GET / - Show home page
const getHomePage = (req, res) => {
  // req.user exists if user is logged in (set by passport)
  res.render("index", { user: req.user });
};

// GET /sign-up - Show sign-up form
const getSignUpForm = (req, res) => {
  res.render("sign-up-form");
};

// POST /sign-up - Handle sign-up form submission
const postSignUp = async (req, res, next) => {
  try {
    // 1. Get username and password from form
    const username = req.body.username;
    const password = req.body.password;

    // 2. Hash the password with bcrypt (10 = salt rounds)
    // This makes the password unreadable in the database
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Insert the user into database
    await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2)",
      [username, hashedPassword]
    );

    // 4. Redirect to home page after successful signup
    res.redirect("/");
  } catch (err) {
    return next(err);
  }
};

// POST /log-in - Handle login form submission
// This is handled by passport.authenticate() middleware in the router
// But we can export it for clarity
const postLogIn = (req, res) => {
  // This function is called by passport middleware
  // If we get here, authentication was successful
  res.redirect("/");
};

// GET /log-out - Handle logout
const getLogOut = (req, res, next) => {
  // passport's logout() method destroys the session
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    // Redirect to home after logout
    res.redirect("/");
  });
};

module.exports = {
  getHomePage,
  getSignUpForm,
  postSignUp,
  postLogIn,
  getLogOut,
};
