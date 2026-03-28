export default function validationErrorHandler(e) {
  return e.issues.map((err) => ({
    field: err.path[0],
    error: err.message,
  }))[0];
}
