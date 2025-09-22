// Authentication/Authorization middleware

function ensureAuthenticated(req, res, next) {
  if (req.session && req.session.user) return next();
  return res.redirect('/login');
}

function permitRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.session || !req.session.user) return res.redirect('/login');
    const { role } = req.session.user;
    if (!allowedRoles.includes(role)) {
      return res.status(403).render('errors/403', { title: 'Forbidden' });
    }
    return next();
  };
}

function ensureTestAdmin(req, res, next) {
  const testAdminEmail = process.env.TEST_ADMIN_EMAIL || 'admin@pl.com';
  if (
    req.session &&
    req.session.user &&
    req.session.user.role === 'admin' &&
    req.session.user.email === testAdminEmail
  ) {
    return next();
  }
  return res.status(403).render('errors/403', { title: 'Forbidden' });
}

module.exports = { ensureAuthenticated, permitRoles, ensureTestAdmin };


