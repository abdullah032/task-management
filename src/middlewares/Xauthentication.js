import jwt from "../utils/jwt";
export default function authentication(req, res, next) {
  try {
    const cookie = req.cookies.securityToken;
    const authHeader = req.get("Authorization");

    const token = cookie || authHeader;
    if (token === undefined) {
      res.status(402).json({ error: Unauthorized });
    }

    const user = jwt.verify(token, process.env.JWT_TOKEN_KEY);

    req.uId = user._id;
    next();
  } catch (error) {
    res.status(402).json({ error: Unauthorized });
  }
}
