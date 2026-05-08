const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");
const { attachSocketServer } = require("./services/socketService");

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();
  const server = http.createServer(app);
  attachSocketServer(server);

  server.listen(PORT, () => {
    console.log(`Online Examination API running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
