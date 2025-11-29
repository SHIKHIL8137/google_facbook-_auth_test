import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import User from '../../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

// We don't need session serialization since we're using JWT
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findByPk(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL
},
async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if user already exists in database
    let user = await User.findOne({ where: { googleId: profile.id } });
    
    if (user) {
      // User already exists, return the user
      return done(null, user);
    } else {
      // User doesn't exist, create a new user
      user = await User.create({
        googleId: profile.id,
        displayName: profile.displayName,
        firstName: profile.name.givenName,
        lastName: profile.name.familyName,
        email: profile.emails[0].value,
        profilePicture: profile.photos[0].value
      });
      
      return done(null, user);
    }
  } catch (error) {
    return done(error, null);
  }
}));

export default passport;