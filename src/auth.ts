// src/auth.ts
import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import authConfig from "./auth.config"
import { prisma } from "@/lib/prisma"

// ✅ هنا يتم إنشاء المتغيرات المصدّرة بدقة
const { auth, handlers, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "database" },
  trustHost: true,
  ...authConfig,
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        // @ts-ignore
        session.user.id = user.id
        // @ts-ignore
        session.user.role = user.role
      }
      return session
    },
  },
})

// ✅ تصدير المتغيرات بشكل منفصل (حتى يراها Webpack وNext.js)
export { auth, handlers, signIn, signOut }
