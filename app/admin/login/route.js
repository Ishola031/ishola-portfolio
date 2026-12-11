
import { NextResponse } from "next/server";

const API_URL =
  process.env.DJANGO_API_URL ||
  process.env.NEXT_PUBLIC_API_URL;

export async function POST(request) {
  try {
    if (!API_URL) {
      return NextResponse.json(
        { detail: "Backend API URL is not configured." },
        { status: 500 }
      );
    }

    const credentials = await request.json();

    const djangoResponse = await fetch(
      `${API_URL.replace(/\/$/, "")}/api/auth/login/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
        cache: "no-store",
      }
    );

    const data = await djangoResponse.json().catch(() => ({}));

    if (!djangoResponse.ok) {
      return NextResponse.json(data, {
        status: djangoResponse.status,
      });
    }

    // Django sends each authentication cookie in a separate Set-Cookie header.
    const setCookieHeaders =
      typeof djangoResponse.headers.getSetCookie === "function"
        ? djangoResponse.headers.getSetCookie()
        : [];

    const cookieValues = {};

    for (const cookie of setCookieHeaders) {
      const firstPart = cookie.split(";")[0];
      const separatorIndex = firstPart.indexOf("=");

      if (separatorIndex === -1) continue;

      const name = firstPart.slice(0, separatorIndex).trim();
      const value = firstPart.slice(separatorIndex + 1).trim();

      if (name === "access_token" || name === "refresh_token") {
        cookieValues[name] = value;
      }
    }

    if (!cookieValues.access_token || !cookieValues.refresh_token) {
      return NextResponse.json(
        { detail: "Login succeeded, but authentication cookies were not received." },
        { status: 502 }
      );
    }

    const response = NextResponse.json(data, {
      status: djangoResponse.status,
    });

    const secure = process.env.NODE_ENV === "production";

    response.cookies.set("access_token", cookieValues.access_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });

    response.cookies.set("refresh_token", cookieValues.refresh_token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    console.error("Admin login route error:", error);

    return NextResponse.json(
      { detail: "Unable to connect to the authentication server." },
      { status: 500 }
    );
  }
}
