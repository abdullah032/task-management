import updateTask from "../../services/updateTask.js";
import mongoose from "mongoose";
export default async function updateHandler(req, res, next) {
  try {
    const data = req.body;

    const { id } = req.params;
    const { _id: uId } = req.user;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next({ error: "Invalid Task Id", status: 400 });
    }

    const response = await updateTask(id, uId, data);

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}
