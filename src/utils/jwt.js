import webToken from "jsonwebtoken";

const jwt = (() => {
  const token = (payload, securityKey, expiryDate) =>
    webToken.sign(payload, securityKey, {
      expiresIn: expiryDate,
    });

  const verify = (token, securityKey) => {
    try {
      return webToken.verify(token, securityKey);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        throw {
          error: "Your session has expired. Please log in again.",
          status: 410,
        };
      }
      if (error.name === "JsonWebTokenError") {
        console.log("JWT RUNS");
        throw {
          error: "Invalid or tampered token. Access denied.",
          status: 401,
        };
      }
      throw { error: "Authentication failed.", status: 410 };
    }
  };

  return { verify, token };
})();

export default jwt;
