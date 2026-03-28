import passport from "passport";
export default function passportLogin(req, res, next) {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) return next({ status: 401, error: info.message });

    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      return res.status(200).json({ user });
    });
    // ----------------------------
  })(req, res, next);
}
