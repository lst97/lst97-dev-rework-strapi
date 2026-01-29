import { z } from "zod";

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  HOST: z.string().default("0.0.0.0"),
  PORT: z.coerce.number().default(1337),
  APP_KEYS: z.string().min(1),
  API_TOKEN_SALT: z.string().min(1),
  ADMIN_JWT_SECRET: z.string().min(32),
  TRANSFER_TOKEN_SALT: z.string().min(1),
  ENCRYPTION_KEY: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  DATABASE_URL: z.url().optional(),
  ADMIN_EMAIL: z.email().optional(),
  ADMIN_USERNAME: z.string().min(1).optional(),
  ADMIN_PASSWORD: z.string().min(8).optional(),
  ADMIN_FIRSTNAME: z.string().min(1).optional(),
  ADMIN_LASTNAME: z.string().min(1).optional(),
});

const clientSchema = z.object({
  STRAPI_ADMIN_API_URL: z.string().url().optional(),
});

const sharedSchema = z.object({
  DATABASE_CLIENT: z.enum(["sqlite", "mysql", "postgres", "mariadb"]),
  DATABASE_HOST: z.string().default("localhost"),
  DATABASE_PORT: z.coerce.number().default(5432),
  DATABASE_NAME: z.string().default("strapi"),
  DATABASE_USERNAME: z.string().default("strapi"),
  DATABASE_PASSWORD: z.string().default("strapi"),
  DATABASE_SSL: z.coerce.boolean().default(false),
  DATABASE_FILENAME: z.string().optional(),
});

export type ValidatedEnv = {
  server: z.infer<typeof serverSchema>;
  client: z.infer<typeof clientSchema>;
  shared: z.infer<typeof sharedSchema>;
};

let validatedEnv: ValidatedEnv | null = null;

function createEnv(): ValidatedEnv {
  const server = serverSchema.parse(process.env);
  const client = clientSchema.parse(process.env);
  const shared = sharedSchema.parse(process.env);

  return { server, client, shared };
}

export function loadEnv(): ValidatedEnv {
  if (validatedEnv) {
    return validatedEnv;
  }

  try {
    validatedEnv = createEnv();
    return validatedEnv;
  } catch (error) {
    console.error("❌ Environment validation failed:");
    if (error instanceof z.ZodError) {
      console.error("Missing or invalid variables:");
      error.issues.forEach((err) => {
        console.error(`  - ${err.path.join(".")}: ${err.message}`);
      });
    } else {
      console.error(error);
    }
    throw new Error("Invalid environment configuration. Check your .env file.");
  }
}

export function clearEnvCache(): void {
  validatedEnv = null;
}

export function getEnv(): ValidatedEnv {
  if (!validatedEnv) {
    throw new Error("Environment not loaded. Call loadEnv() first.");
  }
  return validatedEnv;
}
