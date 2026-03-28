import passport from "passport";
import passportLocal from "passport-local";
import mongoDB from "../models/mongoDB.js";
import passwordSecurity from "../utils/password.js";

const LocalStrategy = passportLocal.Strategy;

async function verifyCallback(username, password, done) {
  try {
    // body should include email and password
    // Check if user exist by email
    console.log("Passport 1");
    const user = await mongoDB.find(
      "User",
      { email: username },
      { email: true, username: true, hash: true, salt: true },
      { skip: 0, limit: 1 },
    );

    if (!user.length) {
      return done(null, false, {
        message: "Invalid email or password. Please try again.",
      });
    }
    console.log("Passport 2");
    const { hash, salt } = user[0];

    if (!passwordSecurity.verify(password, hash, salt)) {
      console.log("Passport 3");
      return done(null, false, {
        message: "Invalid email or password. Please try again.",
      });
    }

    return done(null, user[0]);
  } catch (error) {
    console.log("error");
    done(error);
  }
}

const customFields = { passwordField: "password", usernameField: "email" };
const Strategy = new LocalStrategy(customFields, verifyCallback);

passport.use(Strategy);

passport.serializeUser((user, done) => {
  console.log("Serializer");
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await mongoDB.findById("User", id);
    return done(null, user);
  } catch (error) {
    return done(error);
  }
});
