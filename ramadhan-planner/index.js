// import express
const express = require('express');

// import CORS
const cors = require('cors');

// import bodyParser
const bodyParser = require('body-parser');

// import dotenv untuk load .env
require('dotenv').config();

// init app
const app = express();

// use cors
app.use(cors());

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));

// parse application/json
app.use(bodyParser.json());

// define port
const port = 3000;

// import routes
const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todo');
const categoryRoutes = require('./routes/category');

// route welcome
app.get('/', (req, res) => {
  res.send('Welcome to Ramadhan Planner! 🌙✨');
});

// define routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/categories', categoryRoutes);

// start server
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
