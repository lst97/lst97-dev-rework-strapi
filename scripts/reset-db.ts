import { execSync } from "node:child_process";
import { config } from "dotenv";
import { loadEnv, type ValidatedEnv } from "../src/config/env";

config();

async function resetDatabase(): Promise<void> {
  console.log("⏳ Resetting database...");

  try {
    const env: ValidatedEnv = loadEnv();

    if (!env.shared.DATABASE_CLIENT) {
      throw new Error("DATABASE_CLIENT must be set in environment variables");
    }

    console.log(`ℹ️  Database client: ${env.shared.DATABASE_CLIENT}`);

    const dbClient = env.shared.DATABASE_CLIENT;

    switch (dbClient) {
      case "postgres": {
        console.log("🗑️  Dropping PostgreSQL database...");
        const pgHost = env.shared.DATABASE_HOST;
        const pgPort = env.shared.DATABASE_PORT;
        const pgUser = env.shared.DATABASE_USERNAME;
        const pgPassword = env.shared.DATABASE_PASSWORD;
        const pgDatabase = env.shared.DATABASE_NAME;

        const dropDbCmd = `PGPASSWORD=${pgPassword} psql -h ${pgHost} -p ${pgPort} -U ${pgUser} -c "DROP DATABASE IF EXISTS ${pgDatabase};"`;
        const createDbCmd = `PGPASSWORD=${pgPassword} psql -h ${pgHost} -p ${pgPort} -U ${pgUser} -c "CREATE DATABASE ${pgDatabase};"`;

        try {
          execSync(dropDbCmd, { stdio: "inherit" });
          console.log("✅ Database dropped");
        } catch (_error) {
          console.log("ℹ️  Database might not exist yet, continuing...");
        }

        execSync(createDbCmd, { stdio: "inherit" });
        console.log("✅ Database created");
        break;
      }

      case "mysql": {
        console.log("🗑️  Dropping MySQL database...");
        const mysqlHost = env.shared.DATABASE_HOST;
        const mysqlPort = env.shared.DATABASE_PORT;
        const mysqlUser = env.shared.DATABASE_USERNAME;
        const mysqlPassword = env.shared.DATABASE_PASSWORD;
        const mysqlDatabase = env.shared.DATABASE_NAME;

        const dropDbCmd = `mysql -h ${mysqlHost} -P ${mysqlPort} -u ${mysqlUser} -p${mysqlPassword} -e "DROP DATABASE IF EXISTS \`${mysqlDatabase}\`;"`;
        const createDbCmd = `mysql -h ${mysqlHost} -P ${mysqlPort} -u ${mysqlUser} -p${mysqlPassword} -e "CREATE DATABASE \`${mysqlDatabase}\`;"`;

        try {
          execSync(dropDbCmd, { stdio: "inherit" });
          console.log("✅ Database dropped");
        } catch (_error) {
          console.log("ℹ️  Database might not exist yet, continuing...");
        }

        execSync(createDbCmd, { stdio: "inherit" });
        console.log("✅ Database created");
        break;
      }

      case "sqlite": {
        console.log("🗑️  Removing SQLite database file...");
        const sqlitePath = env.shared.DATABASE_FILENAME || ".tmp/data.db";
        const rmCmd = `rm -f ${sqlitePath} ${sqlitePath}-journal ${sqlitePath}-wal`;

        try {
          execSync(rmCmd, { stdio: "inherit" });
          console.log("✅ Database file removed");
        } catch (_error) {
          console.log("ℹ️  Database file might not exist yet, continuing...");
        }
        break;
      }

      default:
        throw new Error(`Unsupported database client: ${dbClient}`);
    }

    console.log("🎉 Database reset completed successfully!");
    console.log("");
    console.log("⏳ Running admin seed...");

    const seedCmd = `tsx ${__dirname}/seed-admin.ts`;
    execSync(seedCmd, { stdio: "inherit" });
  } catch (error) {
    console.error("❌ Database reset failed:", error);
    process.exit(1);
  }
}

resetDatabase();
