
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {FiFolder, FiCode, FiBriefcase, FiMessageSquare, FiArrowUpRight, FiPlus, FiSettings, FiExternalLink, FiRefreshCw, FiAlertCircle,} from "react-icons/fi";
import api from "../../lib/api";

const statisticsConfig = [
  {
    title: "Total Projects",
    key: "total_projects",
    description: "Portfolio projects",
    icon: FiFolder,
  },
  {
    title: "Technologies",
    key: "total_technologies",
    description: "Technologies available",
    icon: FiCode,
  },
  {
    title: "Services",
    key: "total_services",
    description: "Services offered",
    icon: FiBriefcase,
  },
  {
    title: "Messages",
    key: "total_messages",
    description: "Contact submissions",
    icon: FiMessageSquare,
  },
];

const quickActions = [
  {
    title: "Add New Project",
    description: "Showcase a new project",
    href: "/admin/projects",
    icon: FiFolder,
  },
  {
    title: "Add Technology",
    description: "Update your tech stack",
    href: "/admin/technologies",
    icon: FiCode,
  },
  {
    title: "Manage Services",
    description: "Update your services",
    href: "/admin/services",
    icon: FiBriefcase,
  },
  {
    title: "Site Settings",
    description: "Customize your portfolio",
    href: "/admin/settings",
    icon: FiSettings,
  },
];

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getErrorMessage(error) {
  return (
    error.response?.data?.detail ||
    error.response?.data?.message ||
    error.message ||
    "Unable to load dashboard information."
  );
}

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/dashboard/");

      setDashboard(response.data);
    } catch (err) {
      console.error("Dashboard API error:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const currentHour = new Date().getHours();

  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18
                                                        ? "Good afternoon" : "Good evening";
  const stats = dashboard?.statistics || {};
  const recentProjects = dashboard?.recent_projects || [];
  const recentMessages = dashboard?.recent_messages || [];

  return (
    <div className="mx-auto max-w-375 space-y-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-[#01bb88]">
            {greeting}!
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Here's an overview of your portfolio management panel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={fetchDashboard} disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-[#01bb88]/40 hover:text-[#01bb88] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiRefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link href="/" target="_blank"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-[#01bb88]/40 hover:text-[#01bb88]"
          >
            View Portfolio
            <FiExternalLink size={15} />
          </Link>
        </div>
      </section>

      {/* API error */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <FiAlertCircle size={19} className="mt-0.5 shrink-0 text-red-400"/>

            <div>
              <p className="text-sm font-medium text-red-400">
                Unable to load dashboard
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {error}
              </p>
            </div>
          </div>

          <button type="button" onClick={fetchDashboard}
            className="w-fit text-xs font-semibold text-[#01bb88] hover:text-white"
          >
            Try again
          </button>
        </div>
      )}

      {/* Statistics */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">
            Portfolio Statistics
          </h2>

          <span className="text-xs text-gray-600">
            {loading ? "Loading..." : error ? "Unavailable" : "Live data"}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statisticsConfig.map((stat) => {
            const Icon = stat.icon;
            const value = stats[stat.key];

            return (
              <div key={stat.title}
                className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 transition hover:border-[#01bb88]/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#01bb88]/10 text-[#01bb88]">
                    <Icon size={21} />
                  </div>

                  <span className="text-2xl font-bold text-white">
                    {loading ? "..." : error ? "—" : (value ?? 0)}
                  </span>
                </div>

                <h3 className="mt-5 text-sm font-semibold text-gray-200">
                  {stat.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Additional statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Published Projects",
            value: stats.published_projects,
          },
          {
            title: "Draft Projects",
            value: stats.draft_projects,
          },
          {
            title: "Active Services",
            value: stats.active_services,
          },
          {
            title: "New Messages",
            value: stats.new_messages,
          },
        ].map((item) => (
          <div key={item.title}
            className="rounded-xl border border-white/[0.07] bg-[#111915] p-4"
          >
            <p className="text-xs text-gray-500">{item.title}</p>

            <p className="mt-2 text-xl font-bold text-white">
              {loading ? "..." : error ? "—" : (item.value ?? 0)}
            </p>
          </div>
        ))}
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-5">
          <h2 className="text-base font-semibold text-white">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Quickly access your portfolio management tools.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link key={action.title} href={action.href}
                className="group flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#111915] p-5 transition hover:-translate-y-1 hover:border-[#01bb88]/30"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#01bb88]/10 text-[#01bb88] transition group-hover:bg-[#01bb88] group-hover:text-[#06120d]">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {action.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {action.description}
                    </p>
                  </div>
                </div>

                <FiArrowUpRight size={18} className="text-gray-600 transition group-hover:text-[#01bb88]"/>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent activity */}
      <section className="grid gap-5 xl:grid-cols-2">
        {/* Recent projects */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111915]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Recent Projects
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Your latest portfolio work
              </p>
            </div>

            <Link href="/admin/projects" className="flex items-center gap-1 text-xs font-medium text-[#01bb88] hover:text-white">
              View all
              <FiArrowUpRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-white/5">
            {loading ? (
              <div className="p-6 text-center text-xs text-gray-500">
                Loading projects...
              </div>
            ) : error ? (
              <div className="p-6 text-center text-xs text-gray-500">
                Projects could not be loaded.
              </div>
            ) : recentProjects.length > 0 ? (recentProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-gray-200">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {project.category || "Project"} ·{" "}
                      {formatDate(project.created_at)}
                    </p>
                  </div>

                  <span className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-medium ${project.status === "published"
                        ? "bg-[#01bb88]/10 text-[#01bb88]" : "bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {project.status || "Unknown"}
                  </span>
                </div>
              ))
            ) : (
              <div className="flex min-h-52.5 flex-col items-center justify-center px-5 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#01bb88]/10 text-[#01bb88]">
                  <FiFolder size={22} />
                </div>

                <h3 className="text-sm font-medium text-gray-300">
                  No projects yet
                </h3>

                <p className="mt-2 max-w-xs text-xs leading-5 text-gray-500">
                  Your latest portfolio projects will appear here.
                </p>

                <Link href="/admin/projects" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#01bb88] hover:text-white">
                  <FiPlus size={15} />
                  Manage Projects
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Recent messages */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111915]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Recent Messages
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Messages from your visitors
              </p>
            </div>

            <Link href="/admin/messages" className="flex items-center gap-1 text-xs font-medium text-[#01bb88] hover:text-white">
              View all
              <FiArrowUpRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-white/5">
            {loading ? (
              <div className="p-6 text-center text-xs text-gray-500">
                Loading messages...
              </div>
            ) : error ? (
              <div className="p-6 text-center text-xs text-gray-500">
                Messages could not be loaded.
              </div>
            ) : recentMessages.length > 0 ? (recentMessages.map((message) => (
                <div key={message.id} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-gray-200">
                      {message.name}
                    </h3>

                    <p className="mt-1 truncate text-xs text-gray-500">
                      {message.subject || message.email}
                    </p>

                    <p className="mt-1 text-[10px] text-gray-600">
                      {formatDate(message.created_at)}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-medium ${
                      message.status === "new"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-white/6 text-gray-400"
                    }`}
                  >
                    {message.status || "Unknown"}
                  </span>
                </div>
              ))
            ) : (
              <div className="flex min-h-52.5 flex-col items-center justify-center px-5 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#01bb88]/10 text-[#01bb88]">
                  <FiMessageSquare size={22} />
                </div>

                <h3 className="text-sm font-medium text-gray-300">
                  No messages yet
                </h3>

                <p className="mt-2 max-w-xs text-xs leading-5 text-gray-500">
                  Messages from your visitors will appear here.
                </p>

                <Link href="/admin/messages"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#01bb88] hover:text-white"
                >
                  <FiArrowUpRight size={15} />
                  Manage Messages
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
