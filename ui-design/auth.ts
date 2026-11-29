import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  // Google reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET from .env.local
  providers: [Google],
  // Use our own login page instead of the default one
  pages: { signIn: "/login" },
});