const express = require('express');
const userRoutes = require('./routes/userRoutes');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // لدعم forms

app.set('view engine', 'ejs');
app.use('/users', userRoutes);
app.set('views', path.join(__dirname, 'views'));


app.get('/', (req, res) => res.send('ok'));

module.exports = app;
