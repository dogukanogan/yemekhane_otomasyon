import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'cankaya-yemekhane-api' });
});

// Placeholder routes (implement later)
app.get('/api/menu', (_req, res) => {
  res.json({ message: 'Menü endpoint - implement edilecek' });
});

app.get('/api/occupancy', (_req, res) => {
  res.json({ message: 'Doluluk endpoint - implement edilecek' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
