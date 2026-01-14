// sockets/socket.js
export const setupSocket = (io) => {
  io.on("connection", (socket) => {
    socket.on("register", (userId) => {
      socket.join(userId);
    });
  });
};
