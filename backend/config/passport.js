const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

// Local Strategy
passport.use(new LocalStrategy(
  { usernameField: 'email', passwordField: 'password' },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (!user) return done(null, false, { message: 'No account found with this email.' });
      if (user.isLocked) return done(null, false, { message: 'Account temporarily locked. Try again later.' });
      if (!user.password) return done(null, false, { message: 'Please use your social login.' });
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        await user.incLoginAttempts();
        return done(null, false, { message: 'Invalid password.' });
      }
      await User.findByIdAndUpdate(user._id, {
        loginAttempts: 0,
        $unset: { lockUntil: 1 },
        lastLogin: new Date(),
        $inc: { totalLogins: 1 },
      });
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));

// Google Strategy
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    scope: ['profile', 'email'],
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });
      if (!user) {
        user = await User.findOne({ email: profile.emails[0].value });
        if (user) {
          user.googleId = profile.id;
          if (!user.avatar && profile.photos?.[0]?.value) user.avatar = profile.photos[0].value;
          await user.save();
        } else {
          const names = profile.displayName.split(' ');
          user = await User.create({
            googleId: profile.id,
            email: profile.emails[0].value,
            firstName: names[0] || 'User',
            lastName: names.slice(1).join(' ') || '',
            avatar: profile.photos?.[0]?.value || '',
            isEmailVerified: true,
            authProvider: 'google',
          });
        }
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }));
}

module.exports = passport;
