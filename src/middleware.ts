import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 requires experimental-edge for middleware when targeted globally
export const runtime = "experimental-edge";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for Next.js internals and static files
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
