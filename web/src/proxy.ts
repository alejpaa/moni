import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseEnv } from "@/lib/supabase/env";

// Refreshes the Supabase session cookie and routes by auth state:
// - "/" is the public landing; signed-in users go to /app.
// - "/app" requires a session; "/login" sends signed-in users to /app.
// This is an optimistic check only: pages still call getUser() and RLS
// enforces access in the database.
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasAuthCookie = request.cookies
    .getAll()
    .some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

  // Anonymous visitors (and crawlers) on public pages: skip the auth round trip.
  if (!hasAuthCookie && !pathname.startsWith("/app")) return NextResponse.next();

  let response = NextResponse.next({ request });
  const { url, key } = supabaseEnv();

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        Object.entries(headers).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && pathname.startsWith("/app")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (user && (pathname === "/" || pathname.startsWith("/login"))) {
    return NextResponse.redirect(new URL("/app", request.url));
  }

  return response;
}

export const config = {
  // Only pages: static assets and metadata files (robots, sitemap, llms.txt,
  // manifest, OG image, icons) never need the session.
  matcher: ["/", "/login", "/app/:path*"],
};
