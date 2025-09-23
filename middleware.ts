import { NextAuthRequest } from "next-auth";
import { auth as middleware } from "@/auth";
import { NextResponse } from "next/server";

const baseUrl = process.env.AUTH_URL || "";

export const config = {
  matcher: ["/signup", "/signin", "/dashboard/:path*"],
};

export default middleware((req: NextAuthRequest) => {
  const user = req.auth?.user;

  if (["/signup", "/signin"].includes(req.nextUrl.pathname) && user) {
    return NextResponse.redirect(baseUrl);
  }
  if (req.nextUrl.pathname.startsWith("/dashboard") && (!user || !["SUPERADMIN"].includes(user.role))) {
    return NextResponse.redirect(baseUrl);
  }
});
