
"use client";

import { useCallback, useEffect, useState } from "react";
import { FiPlus, FiX, FiSearch, FiEdit2, FiTrash2 } from "react-icons/fi";
import api from "../../lib/api";

const emptyForm = {
  name: "",
  icon: "",
  is_active: true,
};

export default function TechnologiesPage() {
  const [technologies, setTechnologies] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadTechnologies = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/technologies/");
      const data = response.data;

      setTechnologies(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      console.error("Failed to load technologies:", err);
      setError(
        err.response?.data?.detail ||
          "Unable to load technologies. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTechnologies();
  }, [loadTechnologies]);

  const openAddModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (technology) => {
    setForm({
      name: technology.name || "",
      icon: technology.icon || "",
      is_active: technology.is_active,
    });

    setEditingId(technology.id);
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const getErrorMessage = (data) => {
    if (typeof data === "string") return data;
    if (data?.detail) return data.detail;

    if (data && typeof data === "object") {
      return Object.entries(data)
        .map(([field, messages]) => {
          const message = Array.isArray(messages)
            ? messages.join(", ")
            : String(messages);

          return `${field}: ${message}`;
        })
        .join(" | ");
    }

    return "Something went wrong. Please try again.";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await api.patch(
          `/api/admin/technologies/${editingId}/`,
          form
        );

        setSuccess("Technology updated successfully.");
      } else {
        await api.post("/api/admin/technologies/", form);

        setSuccess("Technology added successfully.");
      }

      setShowModal(false);
      setForm(emptyForm);
      setEditingId(null);

      await loadTechnologies();
    } catch (err) {
      console.error("Technology save failed:", err);
      setError(getErrorMessage(err.response?.data));
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (technology) => {
    try {
      setError("");
      setSuccess("");

      await api.patch(
        `/api/admin/technologies/${technology.id}/`,
        {
          is_active: !technology.is_active,
        }
      );

      setTechnologies((previous) =>
        previous.map((item) =>
          item.id === technology.id
            ? { ...item, is_active: !item.is_active }
            : item
        )
      );

      setSuccess(
        `${technology.name} ${
          technology.is_active ? "deactivated" : "activated"
        } successfully.`
      );
    } catch (err) {
      console.error("Technology status update failed:", err);
      setError(getErrorMessage(err.response?.data));
    }
  };

  const deleteTechnology = async (technology) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${technology.name}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(technology.id);
      setError("");
      setSuccess("");

      await api.delete(
        `/api/admin/technologies/${technology.id}/`
      );

      setTechnologies((previous) =>
        previous.filter((item) => item.id !== technology.id)
      );

      setSuccess("Technology deleted successfully.");
    } catch (err) {
      console.error("Technology deletion failed:", err);
      setError(getErrorMessage(err.response?.data));
    } finally {
      setDeletingId(null);
    }
  };

  const filteredTechnologies = technologies.filter((technology) => {
    const matchesSearch = technology.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && technology.is_active) ||
      (filter === "inactive" && !technology.is_active);

    return matchesSearch && matchesFilter;
  });

  const activeCount = technologies.filter(
    (technology) => technology.is_active
  ).length;

  const inactiveCount = technologies.length - activeCount;

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-12">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Technologies
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage the technologies used across your portfolio projects.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#06110b] transition hover:bg-emerald-400"
        >
          <FiPlus size={18} />
          Add Technology
        </button>
      </div>

      {/* Notifications */}
      {error && !showModal && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          {success}
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Technologies" value={technologies.length} />
        <StatCard label="Active Technologies" value={activeCount} />
        <StatCard label="Inactive Technologies" value={inactiveCount} />
      </div>

      {/* Search and Filters */}
      <section className="flex flex-col gap-4 rounded-2xl border border-[#1c2a22] bg-[#111915] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search technologies..."
            className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] py-3 pl-11 pr-4 text-sm text-white outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: "All" },
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                filter === item.value
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "text-gray-400 hover:bg-[#1b2920] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Technology Table */}
      <section className="overflow-hidden rounded-2xl border border-[#1c2a22] bg-[#111915]">
        <div className="border-b border-[#1c2a22] px-5 py-4">
          <h2 className="font-semibold text-white">
            Technology List
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {filteredTechnologies.length} technologies found
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-gray-400">
            Loading technologies...
          </div>
        ) : filteredTechnologies.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-gray-400">
              No technologies found.
            </p>

            {search || filter !== "all" ? (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setFilter("all");
                }}
                className="mt-3 text-sm text-emerald-400 hover:underline"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-[#0b120e] text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Technology</th>
                  <th className="px-5 py-4 font-medium">Icon</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#1c2a22]">
                {filteredTechnologies.map((technology) => (
                  <tr
                    key={technology.id}
                    className="transition hover:bg-[#152019]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#26382d] bg-[#0b120e] text-sm font-semibold text-emerald-400">
                          {technology.name?.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {technology.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            ID: {technology.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-400">
                      {technology.icon || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          technology.is_active
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-gray-500/10 text-gray-400"
                        }`}
                      >
                        {technology.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(technology)}
                          className="flex items-center gap-2 rounded-lg border border-[#26382d] px-3 py-2 text-xs text-gray-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
                        >
                          <FiEdit2 size={14} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleStatus(technology)}
                          className="rounded-lg border border-[#26382d] px-3 py-2 text-xs text-gray-300 transition hover:text-emerald-400"
                        >
                          {technology.is_active ? "Deactivate" : "Activate"}
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteTechnology(technology)}
                          disabled={deletingId === technology.id}
                          className="flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                        >
                          <FiTrash2 size={14} />
                          {deletingId === technology.id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add / Edit Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="technology-modal-title"
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-[#26382d] bg-[#111915] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#1c2a22] px-6 py-5">
              <div>
                <h2
                  id="technology-modal-title"
                  className="text-lg font-semibold text-white"
                >
                  {editingId ? "Edit Technology" : "Add Technology"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {editingId
                    ? "Update the technology information."
                    : "Add a new technology to your portfolio."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-[#1b2920] hover:text-white disabled:opacity-50"
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Technology Name *
                </label>

                <input
                  required
                  autoFocus
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. React"
                  className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Icon
                </label>

                <input
                  name="icon"
                  value={form.icon}
                  onChange={handleChange}
                  placeholder="Icon class, name or URL"
                  className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Enter the icon value expected by your portfolio frontend.
                </p>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#26382d] bg-[#0b120e] p-4">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={form.is_active}
                  onChange={handleChange}
                  className="h-4 w-4 accent-emerald-500"
                />

                <span>
                  <span className="block text-sm font-medium text-white">
                    Active Technology
                  </span>

                  <span className="mt-1 block text-xs text-gray-500">
                    Make this technology available for your portfolio.
                  </span>
                </span>
              </label>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 border-t border-[#1c2a22] pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-[#26382d] px-5 py-3 text-sm text-gray-300 transition hover:bg-[#17231b] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#06110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Add Technology"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-[#1c2a22] bg-[#111915] p-5">
      <p className="text-sm text-gray-400">{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
