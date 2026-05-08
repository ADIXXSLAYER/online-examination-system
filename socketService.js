const { Server } = require("socket.io");

let io;

function attachSocketServer(server) {
  io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }
  });

  io.on("connection", (socket) => {
    socket.on("join-exam-monitor", (examId) => socket.join(`exam:${examId}`));
    socket.on("leave-exam-monitor", (examId) => socket.leave(`exam:${examId}`));
  });
}

function emitProctoringEvent(examId, payload) {
  if (io) io.to(`exam:${examId}`).emit("proctoring-event", payload);
}

module.exports = { attachSocketServer, emitProctoringEvent };
