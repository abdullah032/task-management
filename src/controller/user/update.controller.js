import updateUser from "../../services/updateUser.js";

export default async function update(req, res, next) {
  try {
    // extract id from req.params
    const { id } = req.params;

    // req.body
    const data = req.body;

    // Update user
    const response = await updateUser(id, data);

    // If everything is ok
    res.status(200).json(response);
  } catch (error) {
    next({ error: "Bad request!", status: 400 });
  }
}
