import { Redis as IORedisClient } from "ioredis";
import { config } from "../../config/index.js";
import { logger } from "../../utils/logger.js";

export const connection = config.redis.url
  ? new IORedisClient(config.redis.url, {
      maxRetriesPerRequest: null, // Required for BullMQ
      tls:
        config.redis.url.startsWith("rediss://") ||
        config.redis.url.includes("upstash.io")
          ? {}
          : undefined,
      keepAlive: 10000,
      retryStrategy(times: number) {
        const delay = Math.min(times * 100, 3000);
        return delay;
      },
    })
  : new IORedisClient({
      host: config.redis.host,
      port: config.redis.port,
      password: config.redis.password || undefined,
      tls: config.redis.host.includes("upstash.io") ? {} : undefined,
      keepAlive: 10000,
      maxRetriesPerRequest: null, // Required for BullMQ
      retryStrategy(times: number) {
        const delay = Math.min(times * 100, 3000);
        return delay;
      },
    });

connection.on("connect", () => {
  logger.info("[BullMQ] Redis connection established");
});

connection.on("error", (error: any) => {
  if (error?.code === "ECONNRESET") {
    logger.warn("[BullMQ] Redis socket reset by server, reconnecting automatically...");
    return;
  }
  logger.error("[BullMQ] Redis connection error", error);
});

export const closeQueueConnection = async () => {
  logger.info("[BullMQ] Closing Redis connection...");
  await connection.quit();
  logger.info("[BullMQ] Redis connection closed");
};
