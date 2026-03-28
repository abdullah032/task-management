import getUser from "../../services/getUser.js";
import verifyEmail from "../../services/verifyEmail.js";

export default async function resetPasswordHandler(req, res, next) {
  try {
    const { id: token } = req.params;
    const verify = await verifyEmail(token);
    const user = await getUser({ email: verify.email });
    const errorMessage = req.flash("validation_msg") || {};
    console.log(errorMessage);
    res.status(200).render("pages/resetPassword", {
      id: user[0]._id,
    });
  } catch (error) {
    next(error);
  }
}
