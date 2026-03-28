import Redis from "ioredis";
import { config } from "./env.js";
const redis = new Redis({
  host: config.redis.host,
  port: config.redis.port,
});

export default redis;
