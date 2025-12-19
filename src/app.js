const express = require('express');
const userRoutes = require('./routes/userRoutes');
const path = require('path');
//const expressLayouts = require('express-ejs-layouts');

const app = express();
app.use(express.json());

app.set('view engine', 'ejs');
app.use('/users', userRoutes);
app.set('views', path.join(__dirname, 'views'));
//app.use(expressLayouts);
app.set('layout', 'layout');

app.get('/', (req, res) => {
  res.json({ status: 'OK' });
});

module.exports = app;
