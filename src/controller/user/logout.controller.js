export default function logout(req, res) {
  req.logOut((e) => console.log(e));
  res.json({ msg: "You are logged out!" });
}
