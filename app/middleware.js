import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";

export async function middleware(request) {
  console.log("hello")
  const session = await getServerSession(authOptions);
  console.log("Middleware triggered:", request.url);
  console.log("Session:", session);

  // Redirect to login if no session
  const user = true
  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:path*", "/services", "/products/:path*", "/products"],
  runtime: "nodejs",
};