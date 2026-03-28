import "dotenv/config";

export const config = {
  port: process.env.PORT || 3000,
  dbUrl: process.env.DATABASE_URL,
  jwt: {
    Key: process.env.JWT_TOKEN_KEY,
    expire: process.JWT_EXPIRE_IN,
  },
  appEmail: {
    email: process.env.EMAIL,
    password: process.env.EMAIL_PASS,
    key: process.env.EMAIL_SECRET_KEY,
    expire: process.env.EMAIL_EXPIRY_TIME,
  },
  otp: {
    expire: process.env.FORGET_PASSWORD_OTP_EXPIRY,
  },
  sessionSecret: process.env.SESSION_SECRET,
  isProduction: process.env.NODE_ENV === "production",
  redis: {
    host: process.env.REDIS_HOST || "127.0.0.1",
    port: process.env.REDIS_PORT || 6379,
  },
};
