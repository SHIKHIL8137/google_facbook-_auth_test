import passport from 'passport';
import { Strategy as FacebookStrategy } from 'passport-facebook';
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

passport.use(new FacebookStrategy({
  clientID: process.env.FACEBOOK_APP_ID,
  clientSecret: process.env.FACEBOOK_APP_SECRET,
  callbackURL: process.env.FACEBOOK_CALLBACK_URL,
  profileFields: ['id', 'displayName', 'name', 'emails', 'photos']
},
async (accessToken, refreshToken, profile, done) => {
  try {
    // Check if user already exists in database
    let user = await User.findOne({ where: { facebookId: profile.id } });
    
    if (user) {
      // User already exists, return the user
      return done(null, user);
    } else {
      // User doesn't exist, create a new user
      user = await User.create({
        facebookId: profile.id,
        displayName: profile.displayName,
        firstName: profile.name.givenName,
        lastName: profile.name.familyName,
        email: profile.emails ? profile.emails[0].value : null,
        profilePicture: profile.photos ? profile.photos[0].value : null
      });
      
      return done(null, user);
    }
  } catch (error) {
    return done(error, null);
  }
}));

export default passport;