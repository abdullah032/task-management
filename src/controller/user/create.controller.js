import createUser from "../../services/createUser.js";
import verifyEmail from "../../services/verifyEmail.js";

export default async function createHandler(req, res, next) {
  try {
    //  Extract token from req.params
    const { token } = req.params;

    // Check is token correct
    const result = await verifyEmail(token);

    const response = await createUser(result);

    // If everything is ok
    res.status(200).send(`
        <h1>Your email has been verified!</h1>
        <p>Go to <a href="http://localhost:5173/login">login</a> page!</p>  
      `);
  } catch (error) {
    next(error);
  }
}
