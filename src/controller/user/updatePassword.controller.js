import pass from "../../utils/password.js";
import updatePassword from "../../services/updatePassword.js";

export default async function updatePasswordHandler(req, res, next) {
  try {
    const { password, id } = req.body;
    const salt = pass.salt();
    const hash = pass.hash(password, salt);
    const update = await updatePassword(id, hash, salt);

    res.send(`
      <h1>You password has been reset!</h1>
        <p>Click here to <a href="http://localhost:5173/login">login<a/></p>
      `);
  } catch (error) {
    next(error);
  }
}
