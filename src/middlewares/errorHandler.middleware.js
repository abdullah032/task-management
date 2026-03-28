export default function errorHandlerMiddleware(err, req, res, next) {
  console.log(err);
  // 2. Handle Mongoose CastErrors specifically
  if (res.headersSent) {
    return next(err);
  }

  if (err.status) {
    return res.status(err.status).json({ ...err });
  }

  return res.status(500).json({ error: "Internal Issues!" });
}
