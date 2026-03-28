import getUserById from "../../services/getUserById.js";
import updatePassword from "../../services/updatePassword.js";
import pass from "../../utils/password.js";

export default async function changePass(req, res, next) {
  try {
    // Extract user id from user object in req
    const uId = req.user._id;

    // Destructure req.body object
    const { oldPassword, password } = req.body;

    // get user by id for extract hash and salt
    const user = await getUserById(uId);

    // Check user old password is correct
    const verify = pass.verify(String(oldPassword), user.hash, user.salt);

    // If password is not correct
    if (!verify) {
      throw { error: "Wrong Password", status: 400 };
    }

    // convert new password into hash and salt
    const salt = pass.salt();
    const hash = pass.hash(password, salt);

    // Update user
    await updatePassword(id, hash, salt);

    //If password successfully changed
    req.logout((e) => console.log(e));

    res.status(200).json({ msg: "Password change", status: 200 });
  } catch (error) {
    // Send error to next
    next(error);
  }
}
