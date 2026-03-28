import getAllTasks from "../../services/getAllTask.js";

export default async function getHandler(req, res) {
  try {
    const { _id: id } = req.user;

    const url = req.protocol + "://" + req.get("host") + req.originalUrl;

    const response = await getAllTasks(id, url);

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ error: "Internal Issue!" });
  }
}
