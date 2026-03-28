import signup from "../../services/signup.js";
export default async function create(req, res, next) {
  try {
    //
    const data = req.body;
    const response = await signup(data);

    res.status(201).json(response);
  } catch (error) {
    next(error);
  }
}
