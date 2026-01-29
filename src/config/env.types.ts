export interface ServerVariables {
  NODE_ENV: "development" | "production" | "test";
  HOST: string;
  PORT: number;
  APP_KEYS: string;
  API_TOKEN_SALT: string;
  ADMIN_JWT_SECRET: string;
  TRANSFER_TOKEN_SALT: string;
  ENCRYPTION_KEY: string;
  JWT_SECRET: string;
  DATABASE_URL?: string;
  ADMIN_EMAIL?: string;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_FIRSTNAME?: string;
  ADMIN_LASTNAME?: string;
}

export interface ClientVariables {
  STRAPI_ADMIN_API_URL?: string;
}

export interface SharedVariables {
  DATABASE_CLIENT: "sqlite" | "mysql" | "postgres" | "mariadb";
  DATABASE_HOST: string;
  DATABASE_PORT: number;
  DATABASE_NAME: string;
  DATABASE_USERNAME: string;
  DATABASE_PASSWORD: string;
  DATABASE_SSL: boolean;
  DATABASE_FILENAME?: string;
}

export interface EnvConfig {
  server: ServerVariables;
  client?: ClientVariables;
  shared: SharedVariables;
}
