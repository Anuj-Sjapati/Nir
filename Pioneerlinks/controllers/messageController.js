// Messages: simple sender->receiver text message
const db = require('../config/db');

const messageController = {
  send: async (req, res) => {
    try {
      const { receiver_id, content } = req.body;
      const senderId = req.session.user.id;
      await db.query('INSERT INTO messages (sender_id, receiver_id, content) VALUES ($1,$2,$3)', [
        senderId,
        receiver_id,
        content
      ]);
      // Redirect based on role
      const role = req.session.user.role;
      if (role === 'consultant') return res.redirect('/consultants/dashboard');
      if (role === 'admin') return res.redirect('/admin/dashboard');
      return res.redirect('/students/dashboard');
    } catch (err) {
      console.error('Message send error', err);
      res.status(500).render('errors/500', { title: 'Server Error', error: err });
    }
  }
};

module.exports = messageController;


