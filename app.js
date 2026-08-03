const express = require('express');
const courseRoutes = require('./routes/courseRoutes');
const authRoutes = require('./routes/authRoutes');
const logger = require('./middlewares/logger');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.send('Welcome to the Project_PEP Course Management API');
});

app.use('/api/courses', courseRoutes);
app.use('/', authRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
