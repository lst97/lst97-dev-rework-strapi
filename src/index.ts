// @ts-check
import { loadEnv } from "./config/env";

// Handle EPIPE error (Error: write EPIPE) which can occur during shutdown
// when the master process tries to communicate with a closed worker.
process.on("uncaughtException", (err: unknown) => {
  if (err && typeof err === "object" && "code" in err && err.code === "EPIPE") return;
  throw err;
});

export default {
  register() {},

  async bootstrap() {
    try {
      const env = loadEnv();

      console.log("✅ Environment variables validated successfully");
      console.log(`Environment: ${env.server.NODE_ENV}`);
      console.log(`Server: ${env.server.HOST}:${env.server.PORT}`);
      console.log(`Database: ${env.shared.DATABASE_CLIENT}`);
    } catch (_error) {
      console.error("❌ Failed to start: Invalid environment configuration");
      console.error("Please check your .env file and ensure all required variables are set.");
      process.exit(1);
    }
  },
};
