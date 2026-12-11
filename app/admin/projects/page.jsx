
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  FiPlus,
  FiSearch,
  FiFolder,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiRefreshCw,
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
  FiFilter,
} from "react-icons/fi";

import api from "../../lib/api";

const categoryOptions = [
  { label: "All Categories", value: "" },
  { label: "Web Development", value: "web-development" },
  { label: "Graphic Design", value: "graphic-design" },
];

const typeOptions = [
  { label: "All Types", value: "" },
  { label: "Client Projects", value: "client-project" },
  { label: "Personal Projects", value: "personal-project" },
];

const statusOptions = [
  { label: "All Status", value: "" },
  { label: "Published", value: "published" },
  { label: "Draft", value: "draft" },
];

function formatLabel(value) {
  if (!value) return "Unknown";

  return value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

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
    "Unable to load projects."
  );
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [totalProjects, setTotalProjects] = useState(0);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/projects/", {
        params: { page },
      });

      const data = response.data;

      // Supports both paginated and non-paginated DRF responses.
      const projectList = Array.isArray(data)
        ? data
        : data.results || [];

      setProjects(projectList);
      setTotalProjects(
        Array.isArray(data) ? data.length : data.count ?? projectList.length
      );

      setHasNext(Boolean(data.next));
      setHasPrevious(Boolean(data.previous));
    } catch (err) {
      console.error("Projects API error:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !normalizedSearch ||
        project.title?.toLowerCase().includes(normalizedSearch) ||
        project.short_description?.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        !category || project.category === category;

      const matchesType = !type || project.type === type;

      const matchesStatus = !status || project.status === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesStatus
      );
    });
  }, [projects, search, category, type, status]);

  const publishedCount = projects.filter(
    (project) => project.status === "published"
  ).length;

  const draftCount = projects.filter(
    (project) => project.status === "draft"
  ).length;

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(project.id);

      await api.delete(`/api/admin/projects/${project.id}/`);

      await fetchProjects();
    } catch (err) {
      console.error("Delete project error:", err);

      window.alert(
        err.response?.data?.detail ||
          "Unable to delete this project. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setType("");
    setStatus("");
  };

  return (
    <div className="mx-auto max-w-375 space-y-8">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-[#01bb88]">
            Portfolio Management
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Projects
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage, organize, and showcase your portfolio projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={fetchProjects}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-[#01bb88]/40 hover:text-[#01bb88] disabled:opacity-50"
          >
            <FiRefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#01bb88] px-4 py-2.5 text-sm font-semibold text-[#06120d] transition hover:bg-[#00a979]"
          >
            <FiPlus size={17} />
            Add Project
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Total Projects",
            value: totalProjects,
            description: "Projects in your portfolio",
          },
          {
            title: "Published Projects",
            value: publishedCount,
            description: "Visible on your portfolio",
          },
          {
            title: "Draft Projects",
            value: draftCount,
            description: "Not yet published",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5"
          >
            <p className="text-sm text-gray-400">{item.title}</p>

            <p className="mt-3 text-3xl font-bold text-white">
              {loading ? "..." : error ? "—" : item.value}
            </p>

            <p className="mt-2 text-xs text-gray-600">
              {item.description}
            </p>
          </div>
        ))}
      </section>

      {/* Error message */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <FiAlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-red-400"
          />

          <div>
            <p className="text-sm font-medium text-red-400">
              Unable to load projects
            </p>

            <p className="mt-1 text-xs text-gray-400">{error}</p>

            <button
              type="button"
              onClick={fetchProjects}
              className="mt-3 text-xs font-semibold text-[#01bb88]"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Projects list */}
      <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111915]">
        {/* Search and filters */}
        <div className="space-y-4 border-b border-white/[0.07] p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-base font-semibold text-white">
                All Projects
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Browse and manage your portfolio work.
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <FiSearch
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects..."
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="flex items-center gap-2 text-gray-500">
              <FiFilter size={15} />
              <span className="text-xs">Filters</span>
            </div>

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#0c120f] px-3 py-2.5 text-xs text-gray-300 outline-none focus:border-[#01bb88]/50"
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#0c120f] px-3 py-2.5 text-xs text-gray-300 outline-none focus:border-[#01bb88]/50"
            >
              {typeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#0c120f] px-3 py-2.5 text-xs text-gray-300 outline-none focus:border-[#01bb88]/50"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {(search || category || type || status) && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-[#01bb88] hover:text-white"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between px-5 py-4">
          <p className="text-xs text-gray-500">
            {loading
              ? "Loading projects..."
              : `Showing ${filteredProjects.length} of ${projects.length} projects on this page`}
          </p>

          <span className="text-xs text-gray-600">
            Page {page}
          </span>
        </div>

        {/* Project cards */}
        <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-xl border border-white/[0.07] bg-[#0c120f]"
              >
                <div className="aspect-video bg-white/4" />

                <div className="space-y-3 p-4">
                  <div className="h-4 w-2/3 rounded bg-white/6" />
                  <div className="h-3 w-full rounded bg-white/4" />
                  <div className="h-3 w-1/2 rounded bg-white/4" />
                </div>
              </div>
            ))
          ) : !error && filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-xl border border-white/[0.07] bg-[#0c120f] transition hover:border-[#01bb88]/30"
              >
                {/* Cover image */}
                <div className="relative aspect-video overflow-hidden bg-[#111915]">
                  {project.cover_image ? (
                    <img
                      src={project.cover_image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#01bb88]/50">
                      <FiFolder size={35} />
                    </div>
                  )}

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold ${
                      project.status === "published"
                        ? "bg-[#01bb88]/15 text-[#01bb88]"
                        : "bg-yellow-500/15 text-yellow-400"
                    }`}
                  >
                    {formatLabel(project.status)}
                  </span>
                </div>

                {/* Project information */}
                <div className="space-y-4 p-4">
                  <div>
                    <div className="mb-2 flex flex-wrap gap-2">
                      <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-gray-400">
                        {formatLabel(project.category)}
                      </span>

                      <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-gray-400">
                        {formatLabel(project.type)}
                      </span>
                    </div>

                    <h3 className="truncate text-sm font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
                      {project.short_description || "No description provided."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/6 pt-3">
                    <span className="text-[11px] text-gray-600">
                      {formatDate(project.created_at)}
                    </span>

                    {project.featured && (
                      <span className="text-[10px] font-medium text-[#01bb88]">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/projects/${project.id}/edit`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-xs font-medium text-gray-300 transition hover:border-[#01bb88]/40 hover:text-[#01bb88]"
                    >
                      <FiEdit2 size={13} />
                      Edit
                    </Link>

                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-[#01bb88]/40 hover:text-[#01bb88]"
                        title="View live project"
                      >
                        <FiExternalLink size={14} />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(project)}
                      disabled={deletingId === project.id}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-red-500/30 hover:text-red-400 disabled:opacity-50"
                      title="Delete project"
                    >
                      {deletingId === project.id ? (
                        <FiRefreshCw size={14} className="animate-spin" />
                      ) : (
                        <FiTrash2 size={14} />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full flex min-h-70 flex-col items-center justify-center px-5 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#01bb88]/10 text-[#01bb88]">
                <FiFolder size={25} />
              </div>

              <h3 className="text-sm font-semibold text-gray-300">
                {projects.length === 0
                  ? "No projects yet"
                  : "No matching projects"}
              </h3>

              <p className="mt-2 max-w-sm text-xs leading-5 text-gray-500">
                {projects.length === 0
                  ? "Start building your portfolio by adding your first project."
                  : "Try changing your search or filters to find a project."}
              </p>

              {projects.length === 0 ? (
                <Link
                  href="/admin/projects/new"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#01bb88] px-4 py-2.5 text-xs font-semibold text-[#06120d] hover:bg-[#00a979]"
                >
                  <FiPlus size={15} />
                  Add Your First Project
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 text-xs font-semibold text-[#01bb88] hover:text-white"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>

        {/* Pagination */}
        {(hasNext || hasPrevious) && (
          <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-4">
            <button
              type="button"
              disabled={!hasPrevious || loading}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-[#01bb88]/40 hover:text-[#01bb88] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FiChevronLeft size={15} />
              Previous
            </button>

            <span className="text-xs text-gray-500">
              Page {page}
            </span>

            <button
              type="button"
              disabled={!hasNext || loading}
              onClick={() => setPage((current) => current + 1)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-[#01bb88]/40 hover:text-[#01bb88] disabled:cursor-not-allowed disabled:opacity-30"
            >
              Next
              <FiChevronRight size={15} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
