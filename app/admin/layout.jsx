
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { FiMenu } from "react-icons/fi";
import AdminSidebar from "./components/AdminSidebar";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Keep the login page separate from the admin layout.
  if (pathname === "/admin/login") {
    return children;
  }

  return (
    <div className="min-h-screen bg-[#090D0B] text-white">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-[260px]">
        {/* Top header */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090D0B]/95 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-lg p-2 text-gray-400 transition hover:bg-white/[0.05] hover:text-white lg:hidden"
            >
              <FiMenu size={22} />
            </button>

            <div>
              <p className="text-sm font-semibold text-white">
                Administration
              </p>
              <p className="text-xs text-gray-500">
                Manage your portfolio
              </p>
            </div>
          </div>

          <div className="hidden text-xs text-gray-500 sm:block">
            Portfolio Management
          </div>
        </header>

        {/* Page content */}
        <main className="px-5 py-8 sm:px-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
