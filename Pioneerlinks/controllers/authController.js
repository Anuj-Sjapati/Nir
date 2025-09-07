// Authentication controller: handles registration, login, and logout
// Flow summary:
// - showLogin/showRegister render simple forms
// - register creates a new user and, based on role, inserts into student/consultant
// - login verifies credentials and creates a session
// - logout destroys session

const bcrypt = require('bcrypt');
const db = require('../config/db');

const authController = {
  showLogin: (req, res) => {
    if (req.session.user) return res.redirect('/');
    res.render('auth/login', { title: 'Login', error: null });
  },

  showRegister: (req, res) => {
    if (req.session.user) return res.redirect('/');
    res.render('auth/register', { title: 'Register', error: null });
  },

  register: async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
      const existing = await db.query('SELECT id FROM users WHERE email=$1', [email]);
      if (existing.rows.length) {
        return res.status(400).render('auth/register', { title: 'Register', error: 'Email already in use' });
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const userResult = await db.query(
        'INSERT INTO users (name, email, password, role) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role',
        [name, email, passwordHash, role]
      );
      const user = userResult.rows[0];

      if (role === 'student') {
        await db.query('INSERT INTO students (user_id, academic_history, qualifications, contact_info) VALUES ($1,$2,$3,$4)', [
          user.id,
          '',
          '',
          ''
        ]);
      } else if (role === 'consultant') {
        await db.query('INSERT INTO consultants (user_id, expertise, availability, bio) VALUES ($1,$2,$3,$4)', [
          user.id,
          '',
          '',
          ''
        ]);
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
      const result = await db.query('SELECT id, name, email, password, role FROM users WHERE email=$1', [email]);
      if (!result.rows.length) {
        return res.status(400).render('auth/login', { title: 'Login', error: 'Invalid credentials' });
      }
      const user = result.rows[0];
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


