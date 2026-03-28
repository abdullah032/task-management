import getUser from "../../services/getUserById.js";
import mongoose from "mongoose";
export default async function get(req, res, next) {
  try {
    const { _id: id } = req.user;

    // if (!mongoose.Types.ObjectId.isValid(id)) {
    //   throw { error: "Invalid Id!", status: 400 };
    // }
    const response = await getUser(id);

    if (response === null) {
      throw { error: "No such use found!", status: 404 };
    }
    return res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}
