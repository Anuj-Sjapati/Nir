// Messages: simple sender->receiver text message
const messageRepo = require('../repositories/messageRepository');

const messageController = {
  send: async (req, res) => {
    try {
      const { receiver_id, content } = req.body;
      const senderId = req.session.user.id;
      await messageRepo.insert(senderId, receiver_id, content);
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


