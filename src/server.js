// import "dotenv/config";
import { config } from "./config/env.js";
import server from "./app.js";
import "./config/connectDB.js";

server.listen(config.port, () =>
  console.log("Port is listening on " + config.port),
);
