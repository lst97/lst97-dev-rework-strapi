import { execSync } from "node:child_process";
import { config } from "dotenv";
import { loadEnv, type ValidatedEnv } from "../src/config/env";

config();

async function seedAdmin(): Promise<void> {
  console.log("⏳ Creating admin user...");

  try {
    const env: ValidatedEnv = loadEnv();

    if (!env.server.ADMIN_EMAIL || !env.server.ADMIN_PASSWORD) {
      throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in environment variables");
    }

    const email = env.server.ADMIN_EMAIL;
    const password = env.server.ADMIN_PASSWORD;
    const firstname = env.server.ADMIN_FIRSTNAME || "Admin";
    const lastname = env.server.ADMIN_LASTNAME || "User";

    console.log(`ℹ️  Creating admin user: ${email}`);

    const command = `pnpm strapi admin:create-user --email="${email}" --password="${password}" --firstname="${firstname}" --lastname="${lastname}"`;

    try {
      execSync(command, {
        stdio: "inherit",
        env: {
          ...process.env,
          NODE_ENV: env.server.NODE_ENV,
          HOST: env.server.HOST,
          PORT: String(env.server.PORT),
        },
      });
      console.log("✅ Admin user created successfully!");
    } catch (error: unknown) {
      if (
        error &&
        typeof error === "object" &&
        "status" in error &&
        error.status === 1 &&
        "stderr" in error &&
        error.stderr?.toString().includes("already exists")
      ) {
        console.log("ℹ️  Admin user already exists, skipping creation");
      } else {
        throw error;
      }
    }

    console.log("🎉 Seeding completed successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seedAdmin();
