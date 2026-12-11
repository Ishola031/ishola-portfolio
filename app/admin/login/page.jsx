
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {FiArrowLeft, FiEye, FiEyeOff, FiLock, FiMail, FiShield,} from "react-icons/fi";
import api from "../../lib/api";

const getLoginError = (data) => {
  if (!data) {
    return "Something went wrong. Please try again.";
  }

  if (typeof data === "string") {
    return data;
  }

  if (data.detail) {
    return data.detail;
  }

  if (data.message) {
    return data.message;
  }

  if (data.error) {
    return data.error;
  }

  // Handle Django REST Framework validation errors.
  const firstError = Object.values(data).flat(Infinity)[0];

  if (typeof firstError === "string") {
    return firstError;
  }

  return "Invalid email or password. Please try again.";
};

export default function AdminLogin() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getCsrfToken = () => {
    const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      // Obtain the CSRF cookie from Django.
      await api.get("/api/auth/csrf/");

      const csrfToken = getCsrfToken();

      // Authenticate with Django.
      await api.post("/api/auth/login/",
        {
          email: email.trim(),
          password,
        },
        {
          headers: csrfToken
            ? { "X-CSRFToken": csrfToken }
            : {},
        }
      );

      // Django sets the HTTP-only authentication cookies.
      router.replace("/admin/dashboard");
    } catch (err) {
      console.error("Login error:", err.response?.data || err);

      if (err.response?.data) {
        setError(getLoginError(err.response.data));
      } else if (err.request) {
        setError(
          "Unable to connect to the server. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#090D0B] px-5 py-12 text-white">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#01bb88]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#01bb88]/10 blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        <Link href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#01bb88]"
        >
          <FiArrowLeft size={16} />
          Back to portfolio
        </Link>

        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#01bb88]/20 bg-[#01bb88]/10">
            <FiShield className="text-3xl text-[#01bb88]" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Welcome <span className="text-[#01bb88]">Back</span>
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Sign in to access your portfolio administration panel.
          </p>
        </div>

        <div className="rounded-2xl border border-white/8 bg-[#111915] p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-semibold">Admin Login</h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                Email address
              </label>

              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input id="email" type="email" placeholder="admin@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required
                  className="h-12 w-full rounded-xl border border-white/10 bg-[#090D0B] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88] focus:ring-2 focus:ring-[#01bb88]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-300">
                Password
              </label>

              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password" required
                  className="h-12 w-full rounded-xl border border-white/10 bg-[#090D0B] pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88] focus:ring-2 focus:ring-[#01bb88]/10"
                />

                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-[#01bb88]"
                >
                  {showPassword ? (
                    <FiEyeOff size={18} />
                  ) : (
                    <FiEye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-[#01bb88]"
                />

                Remember me
              </label>
            </div>

            {/* Error message */}
            {error && (
              <div role="alert" aria-live="polite"
                className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-[#01bb88] text-sm font-semibold text-[#06120d] transition hover:bg-[#00a979] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-7 border-t border-white/[0.07] pt-6">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <FiLock size={13} />
              Secure administrator access
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Ishola. All rights reserved.
        </p>
      </div>
    </main>
  );
}
