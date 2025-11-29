import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import {OAuth2Client} from 'google-auth-library';
import cors from 'cors';
import sequelize from './config/db.config.js';
import User from './models/User.js';
import { generateToken } from './utils/jwt.utils.js';
import { authenticateToken } from './middleware/auth.middleware.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 5003;
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

app.use(cors({origin: "http://localhost:3005", credentials: true}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sync database
sequelize.sync({ alter: true }).then(() => {
  console.log('Database synced successfully');
}).catch((error) => {
  console.error('Database sync error:', error);
});

async function verify(req, res, next){
  const token = req.cookies.client_token;
  if(!token){
    return res.status(401).json({message: "Unauthorized"});
  }

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if(!payload){
      return res.status(401).json({message: "Unauthorized"});
    }
    
    // Check if user exists in database, if not create them
    let user = await User.findOne({ where: { googleId: payload.sub } });
    
    if (!user) {
      // Create new user
      user = await User.create({
        googleId: payload.sub,
        displayName: payload.name,
        firstName: payload.given_name,
        lastName: payload.family_name,
        email: payload.email,
        profilePicture: payload.picture
      });
    }
    
    req.user = user;
    next();
  } catch (error) {
    console.error('Verification error:', error);
    return res.status(401).json({message: "Unauthorized"});
  }
}

app.get('/login', verify, (req, res)=>{
  // Generate JWT token
  const token = generateToken(req.user);
  
  // Set token in httpOnly cookie
  res.cookie('token', token, {
    httpOnly: true,
    secure: false, // Set to true in production with HTTPS
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'lax'
  });
  
  res.status(200).json({
    user: {
      id: req.user.id,
      googleId: req.user.googleId,
      name: req.user.displayName,
      email: req.user.email,
      picture: req.user.profilePicture
    },
    message: "Authorized"
  });
});

// Get current user data (protected route)
app.get('/user', authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    user: {
      id: req.user.id,
      googleId: req.user.googleId,
      name: req.user.displayName,
      email: req.user.email,
      picture: req.user.profilePicture
    }
  });
});

// Logout route
app.get('/logout', (req, res) => {
  // Clear the token cookie
  res.clearCookie('token');
  res.clearCookie('client_token');
  
  res.status(200).json({ 
    success: true, 
    message: 'Logged out successfully' 
  });
});

app.listen(port, ()=>{
  console.log(`Server start at port ${port}`);
});