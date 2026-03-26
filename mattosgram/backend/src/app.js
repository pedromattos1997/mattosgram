require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors({ origin: "*" }));

app.get("/", (req, res) => {
  res.send("MattosGram API ONLINE");
});

app.use("/posts", require("./routes/posts"));

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log("Servidor rodando");
});
