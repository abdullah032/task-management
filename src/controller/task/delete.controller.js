import deleteTask from "../../services/deleteTask.js";
import mongoose from "mongoose";
export default async function deleteHandler(req, res, next) {
  try {
    const { id } = req.params;
    const { _id: uId } = req.user;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next({ error: "Invalid Task ID!", status: 400 });
    }
    const response = await deleteTask(id, uId);
    return res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}
