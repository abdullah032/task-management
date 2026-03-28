import { RateLimiterRedis } from "rate-limiter-flexible";
import redisClient from "../config/redisClient.js";
const requestLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  points: 5, //attempts
  duration: 180, //second (3 minutes)
  keyPrefix: "requestLimiter",
});

export default async function rateLimiting(req, res, next) {
  try {
    const remoteAddress = `${req.ip}:${req.body.email}`;

    await requestLimiter.consume(remoteAddress);
    await next();
  } catch (error) {
    console.log("Limit up");
    if (error?.msBeforeNext) {
      return next({
        error: "Too many attempts. Try again later!",
        status: 429,
      });
    }

    next(error);
  }
}
