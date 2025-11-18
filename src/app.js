const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('<h1>Welcome to StudyTrackr!</h1>');
});

app.get('/about', (req, res) => {
  res.send('<h1>About StudyTrackr</h1><p>Your personal study tracker.</p>');
});

// Middleware to log request details
app.use((req, res, next) => {
  console.log(`${req.method} request for '${req.url}'`);
  next();
});

// JSON parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/info', (req, res) => {
    res.json({
        appName: "StudyTrackr",
        version: "1.0.0",
        description: "A simple app to track your study sessions."
    });
});

app.post('/api/echo', (req, res) => {
    res.json({
        receivedData: req.body
    });
});

// Error handling middleware
app.use((req, res, next) => {
  res.status(404).send("<h1>404 Not Found</h1>");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("<h1>500 Internal Server Error</h1>");
});

// error test
app.get("/error-test", (req, res) => {
  throw new Error("Something went wrong!");
});


app.listen(port, () => {
  console.log(`StudyTrackr app listening at http://localhost:${port}`);
});