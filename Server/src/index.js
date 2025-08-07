// Import thư viện, đối tượng, khai báo biến
const express = require("express");
const path = require("path");
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");

const config = require("./config/config");

const app = express();
app.use(cors());
app.use(express.json());

const router = require("./routers/index");

// Sử dụng kiểu JSON
app.use(express.json());

// Cài đặt static file
const publicPathDirectory = path.join(__dirname, "public");
app.use("/public", express.static(publicPathDirectory));

// Route mặc định
app.get("/", (req, res) => {
  res.json({
    code: 0,
    msg: "OK",
    data: "hello world",
  });
});

// Function run server
const runServer = async () => {
  try {
    // Kết nối database
    await mongoose.connect(config.db.uri, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    // Router
    app.use("/api/v1", router);

    // Run server
    app.listen(config.app.port, () => {
      console.log(`Server is running on http://localhost:${config.app.port}`);
    });
  } catch (error) {
    console.error("Error running server", error);
  }
};

runServer();
