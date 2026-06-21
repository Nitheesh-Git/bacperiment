const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const pool = require("../db/pool");

// ============================================
// PASSPORT STRATEGY SETUP
// ============================================
// This defines HOW to authenticate users
// It runs when passport.authenticate("local") is called

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      // 1. Find user by username in database
      const { rows } = await pool.query(
        "SELECT * FROM users WHERE username = $1",
        [username]
      );
      const user = rows[0];

      // 2. Check if user exists
      if (!user) {
        return done(null, false, { message: "Incorrect username" });
      }

      // 3. Compare submitted password with stored hashed password
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return done(null, false, { message: "Incorrect password" });
      }

      // 4. If everything matches, authentication successful!
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

// ============================================
// PASSPORT SERIALIZATION
// ============================================
// serialize: What to store in the session cookie?
// We store the user ID (small and unique)
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// deserialize: When session cookie is sent, how to get the full user?
// We use the stored ID to fetch the user from database
passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    const user = rows[0];
    done(null, user);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
