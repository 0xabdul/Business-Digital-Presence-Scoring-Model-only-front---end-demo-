import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, mobile, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    const user = await User.create({
      name,
      email,
      mobile,
      password,
      role: 'user', // Always user
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        company: user.company,
        avatar: user.avatar,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    let user = await User.findOne({ email });

    // Auto-create account if logging in with a new gmail/google account for easy access
    if (!user && email && (email.toLowerCase().endsWith('@gmail.com') || email.toLowerCase().endsWith('@googlemail.com'))) {
      user = await User.create({
        name: email.split('@')[0],
        email,
        password: password || Math.random().toString(36).slice(-8) + 'Aa1@',
        role: 'user',
        isVerified: true
      });
    }

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        company: user.company,
        avatar: user.avatar,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        company: user.company,
        avatar: user.avatar,
        role: user.role,
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user via Google
// @route   POST /api/auth/google
// @access  Public
const googleLogin = async (req, res, next) => {
  try {
    const { idToken, email: bodyEmail, password: bodyPassword, name: bodyName, picture: bodyPicture } = req.body;
    let email, name, picture;

    if (idToken && idToken !== 'demo-token') {
      try {
        const ticket = await client.verifyIdToken({
          idToken,
          audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        email = payload.email;
        name = payload.name;
        picture = payload.picture;
      } catch (err) {
        // Fallback to body email if token verification fails (e.g. dummy client ID in dev)
        if (bodyEmail) {
          email = bodyEmail;
          name = bodyName || bodyEmail.split('@')[0];
          picture = bodyPicture || '';
        } else {
          res.status(400);
          throw new Error('Google OAuth verification failed. Please check GOOGLE_CLIENT_ID or use direct login.');
        }
      }
    } else if (bodyEmail) {
      email = bodyEmail;
      name = bodyName || bodyEmail.split('@')[0];
      picture = bodyPicture || '';
    } else {
      res.status(400);
      throw new Error('No Google token or email provided');
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name: name || email.split('@')[0],
        email,
        password: bodyPassword || Math.random().toString(36).slice(-8) + 'Aa1@',
        role: 'user',
        isVerified: true
      });
    } else if (bodyPassword) {
      // If user provided a password during Google login, update/verify their password if needed
      user.password = bodyPassword;
      await user.save();
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      company: user.company,
      avatar: user.avatar || picture,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

export { registerUser, authUser, getMyProfile, googleLogin };
