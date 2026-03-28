import express from "express";
const router = express.Router();

// Middleware
import validateMiddleware from "../middlewares/validate.middleware.js";

// Task validation
import validation from "../dtos/task.validation.js";

import updateHandler from "../controller/task/update.controller.js";
import getAllHandler from "../controller/task/getAll.controller.js";
import createHandler from "../controller/task/create.controller.js";
import deleteHandler from "../controller/task/delete.controller.js";
import getByIdHandler from "../controller/task/getById.controller.js";

// Get all tasks
router.get("/", getAllHandler);

// Get task by task ID
router.get("/:id", getByIdHandler);

// Create task
router.post("/", validateMiddleware(validation.create), createHandler);

// Update task
router.patch("/:id", validateMiddleware(validation.update), updateHandler);

// Delete task
router.delete("/:id", deleteHandler);

export default router;
