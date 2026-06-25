import app from "./app";
import { env } from "./config/env/env";
import { logger } from "./shared/logger/logger";
import { prisma } from "./config/database/prisma";

async function startServer() {
  try {
    await prisma.$connect();

    logger.info("Database connected successfully.");

    app.listen(env.PORT, () => {
      logger.info(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error("Failed to connect to the database.", error);
    process.exit(1);
  }
}

startServer();