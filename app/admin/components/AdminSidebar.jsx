
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {FiHome, FiFolder, FiCode, FiBriefcase, FiHelpCircle, FiMessageSquare, FiSettings, FiX, FiExternalLink, FiShield, FiLogOut,} from "react-icons/fi";
import api from "../../lib/api";

const navigation = [
  {
    title: "Overview",
    href: "/admin/dashboard",
    icon: FiHome,
  },
  {
    title: "Projects",
    href: "/admin/projects",
    icon: FiFolder,
  },
  {
    title: "Technologies",
    href: "/admin/technologies",
    icon: FiCode,
  },
  {
    title: "Services",
    href: "/admin/services",
    icon: FiBriefcase,
  },
  {
    title: "FAQs",
    href: "/admin/faqs",
    icon: FiHelpCircle,
  },
  {
    title: "Messages",
    href: "/admin/messages",
    icon: FiMessageSquare,
  },
  {
    title: "Site Settings",
    href: "/admin/settings",
    icon: FiSettings,
  },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const router = useRouter();

  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const isActive = (href) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to log out?"
    );

    if (!confirmed) return;

    try {
      setLoggingOut(true);
      setLogoutError("");

      await api.post("/api/auth/logout/");

      onClose?.();

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);

      setLogoutError(
        error.response?.data?.detail ||
          "Unable to log out. Please try again."
      );

      setLoggingOut(false);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button type="button" aria-label="Close sidebar" onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-65 flex-col border-r border-white/[0.07] bg-[#0c120f] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-19 items-center justify-between border-b border-white/[0.07] px-6">
          <Link href="/admin/dashboard" onClick={onClose} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#01bb88]/10 text-[#01bb88]">
              <FiShield size={21} />
            </div>

            <div>
              <h2 className="text-base font-bold text-white">
                Ishola<span className="text-[#01bb88]">.</span>
              </h2>

              <p className="text-[11px] text-gray-500">
                Admin Panel
              </p>
            </div>
          </Link>

          <button type="button" onClick={onClose} aria-label="Close sidebar"
            className="text-gray-400 hover:text-white lg:hidden"
          >
            <FiX size={21} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[2px] text-gray-600">
            Workspace
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link key={item.href} href={item.href} onClick={onClose}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#01bb88]/10 text-[#01bb88]"
                      : "text-gray-400 hover:bg-white/4 hover:text-white"
                  }`}
                >
                  <Icon size={19} className={active ? "text-[#01bb88]" : "text-gray-500 group-hover:text-white"}/>
                  <span>{item.title}</span>
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#01bb88]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar footer */}
        <div className="border-t border-white/[0.07] p-4">
          <Link href="/" target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-gray-400 transition hover:bg-white/4 hover:text-[#01bb88]"
          >
            <span>View Portfolio</span>
            <FiExternalLink size={16} />
          </Link>

          {/* Admin Profile */}
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#111915] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#01bb88]/10 text-sm font-bold text-[#01bb88]">
              I
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                Administrator
              </p>

              <p className="text-xs text-gray-500">
                Portfolio Manager
              </p>
            </div>
          </div>

          {/* Logout Error */}
          {logoutError && (
            <p className="mt-3 rounded-lg bg-red-500/10 p-2 text-xs text-red-400">
              {logoutError}
            </p>
          )}

          {/* Logout Button */}
          <button type="button" onClick={handleLogout} disabled={loggingOut}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiLogOut size={18} />

            <span>
              {loggingOut ? "Logging out..." : "Logout"}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}
