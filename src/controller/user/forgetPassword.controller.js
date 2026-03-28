import getUser from "../../services/getUser.js";
import sendEmail from "../../services/sendEmail.js";
import jwt from "../../utils/jwt.js";
import { config } from "../../config/env.js";

export default async function forgetPasswordHandler(req, res, next) {
  try {
    const { email } = req.body;
    const user = await getUser({ email });

    if (!user.length) {
      return next({
        error: "No such user found with this email!",
        status: 404,
      });
    }

    const token = jwt.token({ email }, config.appEmail.key, config.otp.expire);

    await sendEmail(email, token, "/api/v1/user/auth/reset-password/");
    res.status(200).json({ msg: "Please verify you email!" });
  } catch (error) {
    next(error);
  }
}
