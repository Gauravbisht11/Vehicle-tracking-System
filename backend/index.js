const connectToMongo = require('./db');
const express = require('express');
const http = require('http');
const cors = require('cors');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// MongoDB connection
connectToMongo();

// Available Routes 
app.use('/api/auth', require('./routes/auth'));

// WebSocket logic for driver location tracking
let drivers = {};

io.on("connection", (socket) => {

  // Send current drivers to the newly connected client
  socket.emit("drivers-update", Object.values(drivers));


  socket.on("driver-location", (data) => {
    drivers[data.vehicleNumber] = { ...data, socketId: socket.id };
    io.emit("drivers-update", Object.values(drivers));
  });

  socket.on("disconnect", () => {
    for (const vno in drivers) {
      if (drivers[vno].socketId === socket.id) delete drivers[vno];
    }
    io.emit("drivers-update", Object.values(drivers));
  });
});

const port = 5000;
server.listen(port, () => {
  console.log(`Backend and WebSocket listening at http://localhost:${port}`);
});



