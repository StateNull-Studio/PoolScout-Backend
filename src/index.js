const express = require('express');
const app = express();
const port = 3000;
const db = require('./models/db');

app.use(express.json());
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});