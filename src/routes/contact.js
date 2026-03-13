import { Router } from 'express';

const router = Router();

router.post('/', async (req, res) => {
  const { name, email, subject, message, service } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required' });
  }

  // In production, integrate nodemailer here
  console.log('Contact form submission:', { name, email, subject, service, message });

  res.json({ success: true, message: 'Message received. We will contact you shortly.' });
});

export default router;
