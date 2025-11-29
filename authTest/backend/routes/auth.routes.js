import express from 'express';
import passport from 'passport';
import { generateToken } from '../utils/jwt.utils.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Google OAuth authentication route
router.get('/google', 
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Google OAuth callback route
router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Successful authentication, generate JWT token
    const token = generateToken(req.user);
    
    // Set token in httpOnly cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'lax'
    });
    
    // Redirect to frontend dashboard
    res.redirect(`http://localhost:3002/dashboard`);
  }
);

// Facebook OAuth authentication route
router.get('/facebook', 
  passport.authenticate('facebook', { scope: ['public_profile', 'email'] })
);

// Facebook OAuth callback route
router.get('/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: '/' }),
  (req, res) => {
    // Successful authentication, generate JWT token
    const token = generateToken(req.user);
    
    // Set token in httpOnly cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'lax'
    });
    
    // Redirect to frontend dashboard
    res.redirect(`http://localhost:3002/dashboard`);
  }
);

// Logout route
router.get('/logout', (req, res) => {
  // Clear the token cookie
  res.clearCookie('token');
  
  res.status(200).json({ 
    success: true, 
    message: 'Logged out successfully' 
  });
});

// Get current user data (protected route)
router.get('/user', authenticateToken, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user
  });
});

export default router;