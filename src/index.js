import express from 'express';
import cors from 'cors';
import contactRouter from './routes/contact.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SpahTech API running' });
});

app.use('/api/contact', contactRouter);

app.listen(PORT, () => {
  console.log(`SpahTech API running on port ${PORT}`);
});
