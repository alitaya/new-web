import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import type { AdminRole } from '@prisma/client'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email'    },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const admin = await prisma.adminUser.findUnique({
          where: { email: credentials.email as string },
        })

        if (!admin || !admin.isActive) return null

        const valid = await bcrypt.compare(credentials.password as string, admin.password)
        if (!valid) return null

        // Update last login timestamp (fire-and-forget)
        prisma.adminUser.update({
          where: { id: admin.id },
          data: { lastLoginAt: new Date() },
        }).catch(() => {})

        return {
          id:    admin.id,
          email: admin.email,
          name:  admin.name,
          role:  admin.role as AdminRole,
        }
      },
    }),
  ],
  pages: {
    signIn: '/admin/login',
    error:  '/admin/login',
  },
  session: { strategy: 'jwt' as const, maxAge: 8 * 60 * 60 }, // 8 hours
  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id   = user.id
        token.role = user.role
      }
      return token
    },
    async session({ session, token }: { session: any; token: any }) {
      if (token) {
        session.user.id   = token.id   as string
        session.user.role = token.role as AdminRole
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET ?? 'dev-secret-change-in-production',
}

export default NextAuth(authOptions)
