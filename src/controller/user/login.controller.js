import login from "../../services/login.js";

export default async function login(req, res, next) {
  try {
    const body = req.body;
    const response = await login(body);
    res.status(200).json({ user: response });
  } catch (err) {
    next(err);
    if (err.status === 400) {
      return res.status(400).json({ error: "Unauthorized" });
    }
    return res.status(500).json({ error: "Internal issue!" });
  }
}
