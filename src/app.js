const express = require('express');
const authRoutes = require('./routes/authRoutes');
const walletRoutes = require('./routes/walletRoutes');

const app = express();

app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/wallet', walletRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Wallet API is live' });
});

module.exports = app;