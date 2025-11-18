const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// Body parsing (for forms later)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static("public"));

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

// Routes
const indexRouter = require("./src/routes/index");
app.use("/", indexRouter);

// Error fallback
app.use((req, res) => {
  res.status(404).send("<h1>404 Not Found</h1>");
});

app.listen(port, () => console.log(`http://localhost:${port} running`));
