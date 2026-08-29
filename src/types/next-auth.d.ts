import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    orgId?: string;
    role?: "ADMIN" | "ENGINEER";
  }

  interface Session {
    user: {
      id: string;
      orgId?: string;
      role?: "ADMIN" | "ENGINEER";
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    orgId?: string;
    role?: "ADMIN" | "ENGINEER";
  }
}
