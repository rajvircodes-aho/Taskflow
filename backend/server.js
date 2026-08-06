const http = require("http");
const app = require("./src/app");
const connectToDB = require("./src/config/database");
const { initSocket } = require("./src/socket/socket");

require("dotenv").config();

connectToDB();

const server = http.createServer(app);

initSocket(server);

server.listen(5000, () => {
    console.log("Server running on port 5000");
});