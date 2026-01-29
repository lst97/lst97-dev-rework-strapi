declare module "@strapi/strapi" {
  export interface Strapi {
    config(key: string): string;
    config(...keys: string[]): string;
    service(name: string): unknown;
    entityService(namespace: string): unknown;
  }
}

declare module "@strapi/core" {
  export interface Core {
    Strapi: unknown;
  }
}

declare module "@strapi/types" {
  export interface AdminUser {
    id: number;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    password: string;
    isActive: boolean;
    roles: Role[];
    confirmed: boolean;
    blocked: boolean;
    createdAt: Date;
    updatedAt: Date;
    preferedLanguage: string | null;
    registrationToken: string | null;
    resetPasswordToken: string | null;
  }

  export interface Role {
    id: number;
    name: string;
    code: string;
    description: string;
    users: number[];
    permissions: unknown;
  }
}

export * from "@strapi/strapi";
export * from "@strapi/core";
export * from "@strapi/types";
