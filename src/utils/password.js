import crypto from "crypto";
const password = (() => {
  const salt = () => crypto.randomBytes(16).toString("hex");

  const hash = (password, salt) =>
    crypto.scryptSync(password, salt, 64).toString("hex");

  const verify = (password, userHash, userSalt) => {
   
    const hash = crypto.scryptSync(password, userSalt, 64).toString("hex");
    return hash === userHash;
  };

  return { salt, hash, verify };
})();

export default password;
