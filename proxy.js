
import { NextRequest, NextResponse } from "next/server";

const API_URL =
  process.env.DJANGO_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000";

// Check whether the access token has expired.
function isTokenExpired(token) {
  try {
    const payload = token.split(".")[1];

    if (!payload) return true;

    const decoded = JSON.parse(
      atob(
        payload
          .replace(/-/g, "+")
          .replace(/_/g, "/")
      )
    );

    return !decoded.exp || decoded.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

// Read a cookie from Django's Set-Cookie response headers.
function getCookieValue(headers, cookieName) {
  for (const header of headers) {
    const match = header.match(
      new RegExp(`(?:^|,\\s*)${cookieName}=([^;]+)`)
    );

    if (match) {
      return match[1];
    }
  }

  return null;
}

export async function proxy(req) {
  const { pathname } = req.nextUrl;

  /*
  |--------------------------------------------------------------------------
  | ADMIN ROUTES
  |--------------------------------------------------------------------------
  */
  if (pathname === "/admin"){
    return NextResponse.redirect(
      new URL("/", req.url)
    );
  }

  const isAdminLoginPage = pathname === "/admin/login";

  // All admin pages except login require authentication.
  const isAdminProtectedRoute =
    pathname === "/admin" ||
    pathname.startsWith("/admin/");

  if (!isAdminProtectedRoute) {
    return NextResponse.next();
  }

  /*
  |--------------------------------------------------------------------------
  | ADMIN TOKENS
  |--------------------------------------------------------------------------
  */

  let accessToken =
    req.cookies.get("access_token")?.value;

  let refreshToken =
    req.cookies.get("refresh_token")?.value;

  let tokenRefreshed = false;
  let refreshFailed = false;

  /*
  |--------------------------------------------------------------------------
  | TOKEN REFRESH
  |--------------------------------------------------------------------------
  */

  const shouldRefresh =
    (!accessToken || isTokenExpired(accessToken)) &&
    !!refreshToken;

  if (shouldRefresh) {
    try {
      const djangoResponse = await fetch(
        `${API_URL.replace(/\/$/, "")}/api/auth/token/refresh/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Cookie: `refresh_token=${refreshToken}`,
          },
          body: JSON.stringify({
            refresh: refreshToken,
          }),
          cache: "no-store",
        }
      );

      if (!djangoResponse.ok) {
        throw new Error("Refresh token is invalid or expired.");
      }

      // Django rotates and returns the authentication cookies.
      const setCookieHeaders =
        typeof djangoResponse.headers.getSetCookie === "function"
          ? djangoResponse.headers.getSetCookie()
          : [djangoResponse.headers.get("set-cookie") || ""];

      const newAccessToken = getCookieValue(
        setCookieHeaders,
        "access_token"
      );

      const newRefreshToken = getCookieValue(
        setCookieHeaders,
        "refresh_token"
      );

      if (!newAccessToken) {
        throw new Error("New access token was not returned.");
      }

      accessToken = newAccessToken;

      // Refresh rotation may issue a new refresh token.
      refreshToken = newRefreshToken || refreshToken;

      tokenRefreshed = true;
    } catch (error) {
      console.error("Admin token refresh failed:", error);

      refreshFailed = true;
      accessToken = null;
      refreshToken = null;
    }
  }

  /*
  |--------------------------------------------------------------------------
  | LOGIN REDIRECT
  |--------------------------------------------------------------------------
  */

  if (!accessToken && !refreshToken) {
    if (isAdminLoginPage) {
      const response = NextResponse.next();

      if (refreshFailed) {
        response.cookies.delete("access_token");
        response.cookies.delete("refresh_token");
      }

      return response;
    }

    const loginUrl = new URL("/admin/login", req.url);

    loginUrl.searchParams.set("next", pathname);

    const response = NextResponse.redirect(loginUrl);

    response.cookies.delete("access_token");
    response.cookies.delete("refresh_token");

    return response;
  }

  /*
  |--------------------------------------------------------------------------
  | PREPARE RESPONSE
  |--------------------------------------------------------------------------
  */

  const requestHeaders = new Headers(req.headers);

  if (tokenRefreshed && accessToken) {
    requestHeaders.set(
      "cookie",
      `access_token=${accessToken}; refresh_token=${refreshToken}`
    );

    requestHeaders.set(
      "x-middleware-access-token",
      accessToken
    );
  }

  let response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  /*
  |--------------------------------------------------------------------------
  | SAVE REFRESHED COOKIES
  |--------------------------------------------------------------------------
  */

  if (tokenRefreshed && accessToken) {
    const secure = process.env.NODE_ENV === "production";

    response.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    if (refreshToken) {
      response.cookies.set("refresh_token", refreshToken, {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
  }

  /*
  |--------------------------------------------------------------------------
  | AUTHENTICATED USER VISITS LOGIN
  |--------------------------------------------------------------------------
  */

  if (isAdminLoginPage && accessToken) {
    return NextResponse.redirect(
      new URL("/admin/dashboard", req.url)
    );
  }

  return response;
}

/*
|--------------------------------------------------------------------------
| MIDDLEWARE MATCHER
|--------------------------------------------------------------------------
*/

export const config = {
  matcher: ["/admin/:path*"],
};
