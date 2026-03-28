// Packages
import express from "express";
import passport from "passport";
import cors from "cors";
import path from "path";
import flash from "connect-flash";

// Utils
import dirName from "./utils/dirname.js";

// Middleware
import errorHandlerMiddleware from "./middlewares/errorHandler.middleware.js";
import isAuthenticated from "./middlewares/isAuthenticated.middleware.js";

// HTTP Task routes
import taskRouter from "./routes/task.routes.js";

// HTTP User routes
import userRoute from "./routes/user.routes.js";
import sessionConfig from "./config/session.config.js";

const app = express();

// Config cors
app.use(
  cors({
    origin: "http://localhost:5173",
    optionsSuccessStatus: 200,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

// Parse json
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup view engine
app.set("view engine", "ejs");
app.set("views", path.join(dirName, "..", "views"));

// Add session config
app.use(sessionConfig);

// Initialize passport and connect session with passport
app.use(passport.initialize());
app.use(passport.session());

// connect flash
app.use(flash());

// Flash middleware
app.use((req, res, next) => {
  // Your custom validation errors
  res.locals.validation_errors = req.flash("validation_msg");
  next();
});

// Passport and local strategy config
import "./config/passport.config.js";

// Task API/
app.use("/api/v1/task", isAuthenticated, taskRouter);

// User API/
app.use("/api/v1/user", userRoute);

// Error middleware
app.use(errorHandlerMiddleware);
export default app;
