import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import argon2 from "argon2";
import { z } from "zod";
import { prisma, isDatabaseConfigured } from "@/lib/db";
import { hasPermission, type AdminPermission } from "@/lib/permissions";
import type { AdminRoleValue } from "@/types";

const credentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8, // 8 hours
  },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    Credentials({
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(rawCredentials) {
        if (!isDatabaseConfigured()) {
          return null;
        }

        const parsed = credentialsSchema.safeParse(rawCredentials);
        if (!parsed.success) {
          return null;
        }

        const email = parsed.data.email.toLowerCase();
        const user = await prisma.adminUser.findUnique({
          where: { email },
        });

        if (!user || !user.isActive) {
          return null;
        }

        const validPassword = await argon2.verify(
          user.passwordHash,
          parsed.data.password
        );

        if (!validPassword) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role as AdminRoleValue,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: AdminRoleValue }).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        (session.user as { role?: AdminRoleValue }).role =
          token.role as AdminRoleValue;
      }
      return session;
    },
  },
});

export interface AuthenticatedAdmin {
  id: string;
  name: string;
  email: string;
  role: AdminRoleValue;
}

/**
 * Verifies an active administrator session and optional permission directly against PostgreSQL.
 */
export async function getVerifiedAdmin(
  requiredPermission?: AdminPermission
): Promise<
  | { ok: true; admin: AuthenticatedAdmin }
  | { ok: false; status: 401 | 403; message: string }
> {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId || !isDatabaseConfigured()) {
    return { ok: false, status: 401, message: "Authentication required" };
  }

  const admin = await prisma.adminUser.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });

  if (!admin || !admin.isActive) {
    return { ok: false, status: 401, message: "Invalid or inactive session" };
  }

  const role = admin.role as AdminRoleValue;
  if (requiredPermission && !hasPermission(role, requiredPermission)) {
    return {
      ok: false,
      status: 403,
      message: "You do not have permission to perform this operation",
    };
  }

  return {
    ok: true,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role,
    },
  };
}
