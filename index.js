const express = require("express");
const app = express();
const booksRouter = require("./routes/books");

function logger(req, res, next) {
  console.log(`${req.method} request made to ${req.url}`);
  next();
}

app.use(logger);

app.use("/books", booksRouter);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
