require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const app = express();
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const warehousesRoutes = require('./routes/warehouses');
const shipmentsRoutes = require('./routes/shipments');
const vehiclesRoutes = require('./routes/vehicles');
const usersRoutes = require('./routes/users');
const eventsRoutes = require('./routes/events');

app.use(morgan('dev'));
app.use(cookieParser());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/warehouses', warehousesRoutes);
app.use('/api/shipments', shipmentsRoutes);
app.use('/api/vehicles', vehiclesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/events', eventsRoutes);

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server listening on ${port}`);
  });
}

module.exports = app;
