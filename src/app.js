const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Welcome to StudyTrackr!</h1>');
});

app.get('/about', (req, res) => {
  res.send('<h1>About StudyTrackr</h1><p>Your personal study tracker.</p>');
});

app.listen(port, () => {
  console.log(`StudyTrackr app listening at http://localhost:${port}`);
});