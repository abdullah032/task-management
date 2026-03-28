import express from "express";
import passport from "passport";

// Controllers
import changePasswordHandler from "../controller/user/changePass.controller.js";
import getUserHandler from "../controller/user/get.controller.js";
import signupHandler from "../controller/user/signup.controller.js";
import updateUserHandler from "../controller/user/update.controller.js";
import deleteHandler from "../controller/user/delete.controller.js";
import resetPasswordHandler from "../controller/user/resetPassword.controller.js";
import createHandler from "../controller/user/create.controller.js";
import logoutHandler from "../controller/user/logout.controller.js";
import passportLoginHandler from "../controller/user/passportLogin.controller.js";
import updatePasswordHandler from "../controller/user/updatePassword.controller.js";

// Validation Schema
import validation from "../dtos/user.validation.js";

// Middlewares
import validateMiddleware from "../middlewares/validate.middleware.js";
import rateLimitingMiddleware from "../middlewares/rateLimiting.middleware.js";
import isAuthenticatedMiddleWare from "../middlewares/isAuthenticated.middleware.js";
import forgetPasswordHandler from "../controller/user/forgetPassword.controller.js";

const router = express.Router();

// Get user
router.get("/", isAuthenticatedMiddleWare, getUserHandler);

// Get user
router.get("/logout", isAuthenticatedMiddleWare, logoutHandler);

// Signup user
router.post(
  "/signup",
  rateLimitingMiddleware,
  validateMiddleware(validation.create),
  signupHandler,
);

//create user
router.get("/create-user/:token", createHandler);

// Login user
router.post(
  "/login",
  rateLimitingMiddleware,
  validateMiddleware(validation.login),
  passportLoginHandler,
);

// Reset password
router.get("/auth/reset-password/:id", resetPasswordHandler);

// update password
router.post(
  "/auth/reset-password/update",
  validateMiddleware(validation.resetPass),
  updatePasswordHandler,
);

// forget password
router.post(
  "/auth/forget-password",
  validateMiddleware(validation.forgetPassword),
  forgetPasswordHandler,
);

// Update user
router.patch(
  "/:id",
  isAuthenticatedMiddleWare,
  validateMiddleware(validation.update),
  updateUserHandler,
);

// Change password
router.put(
  "/auth/change-password",
  validateMiddleware(validation.changePass),
  changePasswordHandler,
);

// Delete user
router.delete("/:id", deleteHandler);

export default router;
