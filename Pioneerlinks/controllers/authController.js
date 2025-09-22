// Authentication controller: handles registration, login, and logout
// Flow summary:
// - showLogin/showRegister render simple forms
// - register creates a new user and, based on role, inserts into student/consultant
// - login verifies credentials and creates a session
// - logout destroys session

const bcrypt = require('bcrypt');
const userRepo = require('../repositories/userRepository');
const studentRepo = require('../repositories/studentRepository');
const consultantRepo = require('../repositories/consultantRepository');

const authController = {
  showLogin: (req, res) => {
    if (req.session.user) return res.redirect('/');
    res.render('auth/login', { title: 'Login', error: null, active: 'login' });
  },

  showRegister: (req, res) => {
    if (req.session.user) return res.redirect('/');
    res.render('auth/register', { title: 'Register', error: null, active: 'register' });
  },

  register: async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
      // Only allow signup as student or consultant
      if (!['student', 'consultant'].includes(role)) {
        return res.status(400).render('auth/register', { title: 'Register', error: 'Invalid role selection' });
      }
      const existing = await userRepo.getByEmail(email);
      if (existing) {
        return res.status(400).render('auth/register', { title: 'Register', error: 'Email already in use' });
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await userRepo.createUser({ name, email, passwordHash, role });

      if (role === 'student') {
        await studentRepo.createProfile(user.id);
      } else if (role === 'consultant') {
        await consultantRepo.createProfile(user.id);
      }

      req.session.user = user;
      return res.redirect('/');
    } catch (err) {
      console.error('Register error', err);
      return res.status(500).render('auth/register', { title: 'Register', error: 'Server error' });
    }
  },

  login: async (req, res) => {
    const { email, password } = req.body;
    try {
      const user = await userRepo.getByEmailAuth(email);
      if (!user) {
        return res.status(400).render('auth/login', { title: 'Login', error: 'Invalid credentials' });
      }
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return res.status(400).render('auth/login', { title: 'Login', error: 'Invalid credentials' });
      }
      delete user.password;
      req.session.user = user;
      return res.redirect('/');
    } catch (err) {
      console.error('Login error', err);
      return res.status(500).render('auth/login', { title: 'Login', error: 'Server error' });
    }
  },

  logout: (req, res) => {
    req.session.destroy(() => {
      res.redirect('/login');
    });
  }
};

module.exports = authController;


