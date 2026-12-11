require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const { connect } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Simple Item schema
const Item = mongoose.model('Item', new mongoose.Schema({
  name: String,
  createdAt: { type: Date, default: Date.now },
}));

app.get('/', (req, res) => {
  res.send('Hello from the final-devops app!');
});

app.get('/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  // 1 = connected, 0 = disconnected
  const status = dbState === 1 ? 'ok' : 'degraded';
  res.json({ status, db: dbState === 1 ? 'connected' : 'disconnected' });
});

app.get('/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

connect()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
