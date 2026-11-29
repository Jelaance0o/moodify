const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const songRoute = require("./routes/song.routes");

const app = express();

app.use(
  cors({
    origin: "https://moodify-flax.vercel.app",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoute);

module.exports = app;
