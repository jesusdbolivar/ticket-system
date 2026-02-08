import { NextRequest, NextResponse } from "next/server";
import { getSupabaseReqResClient } from "./src/supabase-utils/reqResClient";

export async function middleware(request:NextRequest) {
  const { supabase, response } = getSupabaseReqResClient({ request: request });
  const session = await supabase.auth.getSession();

  const requestedPath = request.nextUrl.pathname;
  const sessionUser = session.data?.session?.user;

  console.log("requestedPath", requestedPath);

  if (requestedPath.startsWith("/tickets")) {
    if (!sessionUser) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  } else if (requestedPath === "/") {
    if (sessionUser) {
      return NextResponse.redirect(new URL("/tickets", request.url));
    }
  }

  return response.value;
}

export const config = {
  matcher: ["/((?!.*\\.).*)"],
};