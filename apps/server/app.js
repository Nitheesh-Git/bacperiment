const path = require("node:path");
const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");
const authRouter = require("./routes/authRouter");

// ============================================
// EXPRESS APP SETUP
// ============================================
const app = express();

// Set EJS as the view engine
// This tells Express to use .ejs files to render HTML
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ============================================
// MIDDLEWARE - ORDER MATTERS!
// ============================================
// 1. Session middleware - creates session cookies
app.use(session({
  secret: "your-secret-key",
  resave: false,
  saveUninitialized: false,
}));

// 2. Passport middleware - initializes passport
app.use(passport.initialize());

// 3. Passport session middleware - connects passport to sessions
// This reads the session cookie and deserializes the user
app.use(passport.session());

// 4. Body parser middleware - parses form data
// This converts form data into req.body object
app.use(express.urlencoded({ extended: false }));

// ============================================
// ROUTES
// ============================================
// Use the auth router for all authentication routes
app.use("/", authRouter);

// ============================================
// START SERVER
// ============================================
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

