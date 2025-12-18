require('dotenv').config();
const express = require('express');
const cors = require('cors');
const productsRouter = require('./routes/products');
const checkoutRouter = require('./routes/checkout');
const webhookRouter = require('./routes/webhook');
const seedRouter = require('./routes/seed');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 4000;

// JSON body parser for non-webhook routes
app.use((req, res, next) => {
  if (req.originalUrl === '/api/webhook') return next();
  express.json()(req, res, next);
});

app.use(cors());

app.get('/', (req, res) => res.send('Shop backend running'));

app.use('/api/products', productsRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/webhook', webhookRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/seed', seedRouter);

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
