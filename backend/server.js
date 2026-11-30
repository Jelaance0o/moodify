require("dotenv").config();
const app = require("./src/app");
const connectToDB = require("./src/config/database");
connectToDB();

app.listen(3000, () => {
  console.log("Server is Running....");
});

app.get("/", (req, res) => {
  res.status(200).send("Moodify Backend is Running!");
});
