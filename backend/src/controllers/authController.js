const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
const { comparePassword, hashPassword } = require('../utils/hashPassword');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const signAdminToken = (user) =>
  jwt.sign(
    { userId: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET || 'structural_engineering_super_secret_jwt_key_2026',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

const formatPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role
});

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = signAdminToken(user);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: formatPublicUser(user)
    });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, name: true, email: true, role: true, createdAt: true }
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedEmail = String(email || '').trim().toLowerCase();
    if (!name || !EMAIL_REGEX.test(normalizedEmail) || !password || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Name, valid email, and password (minimum 8 characters) are required'
      });
    }

    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        password: hashedPassword,
        role: role === 'CLIENT' ? 'CLIENT' : 'ADMIN'
      }
    });

    res.status(201).json({
      success: true,
      user: formatPublicUser(user)
    });
  } catch (err) {
    next(err);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password (minimum 8 characters) are required'
      });
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.userId } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const isMatch = await comparePassword(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    const hashedPassword = await hashPassword(newPassword);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword }
    });

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    next(err);
  }
};

const updateEmail = async (req, res, next) => {
  try {
    const { currentPassword, newEmail } = req.body;
    const normalizedEmail = String(newEmail || '').trim().toLowerCase();

    if (!currentPassword || !EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Current password and a valid new email address are required'
      });
    }

    const user = await prisma.user.findUnique({ where: { id: req.user.userId } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const isMatch = await comparePassword(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    const conflict = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (conflict && conflict.id !== user.id) {
      return res.status(400).json({ success: false, message: 'That email address is already registered' });
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: { email: normalizedEmail }
    });

    res.json({
      success: true,
      message: 'Administrator email updated successfully',
      token: signAdminToken(updatedUser),
      user: formatPublicUser(updatedUser)
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, getMe, register, changePassword, updateEmail };
