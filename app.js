require("dotenv").config();

const express = require("express");
const app = express();

const data = {
  app: "My AWS Backend",
  status: "running",
  message: "Hello from AWS",
  users: [
    { id: 1, name: "Ramesh" },
    { id: 2, name: "Adarsh" }
  ]
};

app.get("/", (req, res) => {
  res.json(data);
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}  http://localhost:${PORT}
`);
});
