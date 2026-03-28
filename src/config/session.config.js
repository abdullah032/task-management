import MongoStore from "connect-mongo";
import session from "express-session";
import { config } from "./env.js";

const sessionStore = MongoStore.create({
  collectionName: "session",
  mongoUrl: config.dbUrl,
  stringify: true,
  ignoreErrors: true,
  touchAfter: 24 * 3600, //It tells the store: "Only update the database if the session data has actually changed, OR if 24 hours have passed since the last update.
  crypto: {
    secret: config.sessionSecret,
  },
});

sessionStore.on("error", (err) => {
  if (err.message.includes("Unable to find the session to touch")) return;
  console.error("Critical Session Store Error:", err);
});

const sessionConfig = session({
  secret: config.sessionSecret,
  saveUninitialized: true,
  resave: false,
  store: sessionStore,
  name: "sessionID",
  cookie: {
    secure: false,
    httpOnly: true,
    path: "/",
    sameSite: true,
    maxAge: 1000 * 60 * 60 * 168, // 7 days
  },
});

export default sessionConfig;
