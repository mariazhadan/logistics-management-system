require('dotenv').config();

const express = require('express');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const shipmentsRoutes = require('./routes/shipments');
const usersRoutes = require('./routes/users');

const app = express();

app.use(morgan('dev'));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/shipments', shipmentsRoutes);
app.use('/api/users', usersRoutes);

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on ${port}`);
  });
}

module.exports = app;
