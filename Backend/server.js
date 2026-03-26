const express = require('express');
const cors = require('cors');
const app = express();

const usersRouter = require('./routes/auth');

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use('/', usersRouter);

app.listen(3001, () => {
    console.log("Backend running port 3001");
});