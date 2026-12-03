const express = require('express');
const notesRoutes = require('./routes/notes');
const app = express();

app.use(express.json());
app.use('/notes', notesRoutes);

app.get('/', (req, res) => {
  res.send('SERVER ACTIVATED');
});

app.listen(3000, () => {
  console.log('server running on http://localhost:3000');
});