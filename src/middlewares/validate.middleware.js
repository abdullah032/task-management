import zod from "zod";
import validationErrorHandler from "../utils/validationErrorHandler.js";
export default function validateMiddleware(schema) {
  return (req, res, next) => {
    try {
      const body = req.body;
      const response = schema.parse(body);
      req.body = response;
      next();
    } catch (e) {
      console.log("Validation runs errors");
      if (e instanceof zod.ZodError)
        if (req.accepts("html") && req.path.includes("/auth/reset-password")) {
          req.flash("validation_msg", {
            status: 400,
            ...validationErrorHandler(e),
          });
          return req.session.save((err) => {
            if (err) return err;
            res.redirect(req.get("referer") || "back");
          });
        }
      next({
        status: 400,
        ...validationErrorHandler(e),
      });
    }
  };
}
