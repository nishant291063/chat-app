const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

let users = [];

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // Join with username
  socket.on("join", (username) => {
    users.push({ id: socket.id, username });
    io.emit("user_list", users);
  });

  // Send message
  socket.on("send_message", (data) => {
    io.emit("receive_message", data);
  });

  socket.on("send_file", (data) => {
  io.emit("receive_file", data);
});

  // Typing
  socket.on("typing", (username) => {
    socket.broadcast.emit("typing", username);
  });

  // Disconnect
  socket.on("disconnect", () => {
    users = users.filter((u) => u.id !== socket.id);
    io.emit("user_list", users);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});

