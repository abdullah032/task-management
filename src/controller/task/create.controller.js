import createTask from "../../services/createTask.js";
import countItems from "../../services/countItems.js";

export default async function createHandler(req, res) {
  try {
    const data = req.body;

    const { _id: id } = req.user;

    data.userId = id;

    const totalTask = await countItems("Task", { userId: id });

    const response = await createTask(data);

    res.status(200).json(response);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: "Internal Issue",
    });
  }
}
