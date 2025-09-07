// Pioneerlinks – Education Consultant Management System
// Entry point: sets up Express app, sessions, routes, views, and static assets

const path = require('path');
const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const layouts = require('express-ejs-layouts');
require('dotenv').config();

const app = express();

// View engine setup (EJS templates)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(layouts);
app.set('layout', 'layout');

// Static files
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Body parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Method override to support PUT/DELETE via HTML forms
app.use(methodOverride('_method'));

// Simple session configuration (memory store for learning/demo)
// For production, use a persistent session store.
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev_session_secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
  })
);

// Make logged-in user available in EJS templates
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// Routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const consultantRoutes = require('./routes/consultantRoutes');
const adminRoutes = require('./routes/adminRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const messageRoutes = require('./routes/messageRoutes');
const courseRoutes = require('./routes/courseRoutes');

app.use('/', authRoutes);
app.use('/students', studentRoutes);
app.use('/consultants', consultantRoutes);
app.use('/admin', adminRoutes);
app.use('/appointments', appointmentRoutes);
app.use('/applications', applicationRoutes);
app.use('/payments', paymentRoutes);
app.use('/messages', messageRoutes);
app.use('/courses', courseRoutes);

// Home route
app.get('/', (req, res) => {
  if (!req.session.user) {
    return res.render('auth/login', { title: 'Login' });
  }
  const role = req.session.user.role;
  if (role === 'admin') return res.redirect('/admin/dashboard');
  if (role === 'consultant') return res.redirect('/consultants/dashboard');
  return res.redirect('/students/dashboard');
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('errors/404', { title: 'Not Found' });
});

// Error handler (very simple for learning purposes)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unexpected error:', err);
  res.status(500).render('errors/500', { title: 'Server Error', error: err });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Pioneerlinks server running at http://localhost:${PORT}`);
});


