import getTaskById from "../../services/getTaskById.js";

export default async function getByIdHandler(req, res, next) {
  try {
    const taskId = req.params.id;
    const userId = String(req.user._id);

    const response = await getTaskById(taskId, userId);
    return res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}
