import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

export const generateToken = (user) => {
  return jwt.sign(
    { 
      id: user.id,
      googleId: user.googleId,
      facebookId: user.facebookId,
      email: user.email 
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};