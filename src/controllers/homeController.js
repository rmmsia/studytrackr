exports.home = (req, res) => {
  res.render("index", {
    time: new Date().toLocaleString(),
  });
};
