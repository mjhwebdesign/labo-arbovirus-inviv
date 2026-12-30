import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
 const responseHeaders = new Headers();

 if (process.env.APP_ENV === "staging") {
  responseHeaders.set("X-Robots-Tag", "noindex, nofollow, noarchive");

  const username = process.env.STAGING_AUTH_USER;
  const password = process.env.STAGING_AUTH_PASSWORD;
  const authorization = request.headers.get("authorization");

  if (!username || !password) {
   return new NextResponse("Staging authentication is not configured.", {
    status: 503,
    headers: responseHeaders,
   });
  }

  const expected = `Basic ${Buffer.from(`${username}:${password}`).toString(
   "base64",
  )}`;

  if (authorization !== expected) {
   responseHeaders.set(
    "WWW-Authenticate",
    'Basic realm="Staging", charset="UTF-8"',
   );

   return new NextResponse("Authentication required.", {
    status: 401,
    headers: responseHeaders,
   });
  }
 }

 return NextResponse.next({
  headers: responseHeaders,
 });
}

export const config = {
 matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
