const express = require("express");
const cors = require("cors");

const bfhlRoutes = require("./routes/bfhl.routes");

const app = express();

app.get("/", (req, res) => {
  res.send("BFHL API Running");
});

app.use(cors());
app.use(express.json());

app.use("/bfhl", bfhlRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`);
});