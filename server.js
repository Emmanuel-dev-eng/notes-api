const express = require('express');
const notesRoutes = require('./routes/notes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('SERVER ACTIVATED');
});

app.use('/notes', notesRoutes);

app.listen(3000, () => {
  console.log('server running on http://localhost:3000');
});