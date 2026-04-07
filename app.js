const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(express.json());
app.use(cookieParser());

const authRoutes = require('./routes/auth.routes');
const contactRoutes = require('./routes/contact.routes');

app.use('/auth', authRoutes);
app.use('/contacts', contactRoutes);

module.exports = app;