import NextAuth from "next-auth";
import { auth } from "./lib/auth";

export const { handlers, signIn, signOut } = auth;
export { auth as middleware } from "./lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/api/protected/:path*"],
};
