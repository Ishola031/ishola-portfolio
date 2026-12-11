
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FiPlus,
  FiX,
  FiSearch,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import api from "../../lib/api";

const emptyForm = {
  title: "",
  description: "",
  icon: "",
  technologies: [],
  is_active: true,
};

export default function ServicesPage() {
  const [services, setServices] = useState([]);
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

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [servicesResponse, technologiesResponse] =
        await Promise.all([
          api.get("/api/admin/services/"),
          api.get("/api/admin/technologies/"),
        ]);

      const serviceData = servicesResponse.data;
      const technologyData = technologiesResponse.data;

      setServices(
        Array.isArray(serviceData)
          ? serviceData
          : serviceData.results || []
      );

      setTechnologies(
        Array.isArray(technologyData)
          ? technologyData
          : technologyData.results || []
      );
    } catch (err) {
      console.error("Failed to load services:", err);
      setError(
        err.response?.data?.detail ||
          "Unable to load services. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAddModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (service) => {
    setForm({
      title: service.title || "",
      description: service.description || "",
      icon: service.icon || "",
      technologies: (service.technologies || []).map((item) =>
        typeof item === "object" ? item.id : item
      ),
      is_active: service.is_active,
    });

    setEditingId(service.id);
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

  const handleTechnologyChange = (technologyId) => {
    setForm((previous) => ({
      ...previous,
      technologies: previous.technologies.includes(technologyId)
        ? previous.technologies.filter((id) => id !== technologyId)
        : [...previous.technologies, technologyId],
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

      const payload = {
        ...form,
        technologies: form.technologies,
      };

      if (editingId) {
        await api.patch(
          `/api/admin/services/${editingId}/`,
          payload
        );

        setSuccess("Service updated successfully.");
      } else {
        await api.post("/api/admin/services/", payload);

        setSuccess("Service added successfully.");
      }

      setShowModal(false);
      setForm(emptyForm);
      setEditingId(null);

      await loadData();
    } catch (err) {
      console.error("Service save failed:", err);
      setError(getErrorMessage(err.response?.data));
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (service) => {
    try {
      setError("");
      setSuccess("");

      await api.patch(`/api/admin/services/${service.id}/`, {
        is_active: !service.is_active,
      });

      setServices((previous) =>
        previous.map((item) =>
          item.id === service.id
            ? { ...item, is_active: !item.is_active }
            : item
        )
      );

      setSuccess(
        `${service.title} ${
          service.is_active ? "deactivated" : "activated"
        } successfully.`
      );
    } catch (err) {
      console.error("Service status update failed:", err);
      setError(getErrorMessage(err.response?.data));
    }
  };

  const deleteService = async (service) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${service.title}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(service.id);
      setError("");
      setSuccess("");

      await api.delete(`/api/admin/services/${service.id}/`);

      setServices((previous) =>
        previous.filter((item) => item.id !== service.id)
      );

      setSuccess("Service deleted successfully.");
    } catch (err) {
      console.error("Service deletion failed:", err);
      setError(getErrorMessage(err.response?.data));
    } finally {
      setDeletingId(null);
    }
  };

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && service.is_active) ||
      (filter === "inactive" && !service.is_active);

    return matchesSearch && matchesFilter;
  });

  const activeCount = services.filter(
    (service) => service.is_active
  ).length;

  const inactiveCount = services.length - activeCount;

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-12">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Services
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage the services displayed on your portfolio website.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#06110b] transition hover:bg-emerald-400"
        >
          <FiPlus size={18} />
          Add Service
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
        <StatCard label="Total Services" value={services.length} />
        <StatCard label="Active Services" value={activeCount} />
        <StatCard label="Inactive Services" value={inactiveCount} />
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
            placeholder="Search services..."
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

      {/* Services List */}
      <section className="overflow-hidden rounded-2xl border border-[#1c2a22] bg-[#111915]">
        <div className="border-b border-[#1c2a22] px-5 py-4">
          <h2 className="font-semibold text-white">Service List</h2>

          <p className="mt-1 text-xs text-gray-500">
            {filteredServices.length} services found
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-sm text-gray-400">
            Loading services...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-gray-400">
              No services found.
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
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[#0b120e] text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Service</th>
                  <th className="px-5 py-4 font-medium">Technologies</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#1c2a22]">
                {filteredServices.map((service) => (
                  <tr
                    key={service.id}
                    className="transition hover:bg-[#152019]"
                  >
                    <td className="max-w-sm px-5 py-4">
                      <div className="flex items-start gap-3">
                        {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#26382d] bg-[#0b120e] text-emerald-400">
                          {service.icon || service.title?.charAt(0)}
                        </div> */}

                        <div>
                          <p className="text-sm font-medium text-white">
                            {service.title}
                          </p>

                          <p className="mt-1 line-clamp-2 text-xs text-gray-500">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex max-w-xs flex-wrap gap-2">
                        {(service.technologies || []).length > 0 ? (
                          service.technologies.slice(0, 3).map((item) => {
                            const technologyId =
                              typeof item === "object" ? item.id : item;

                            const technology = technologies.find(
                              (tech) => tech.id === technologyId
                            );

                            return (
                              <span
                                key={technologyId}
                                className="rounded-md border border-[#26382d] bg-[#0b120e] px-2 py-1 text-xs text-gray-400"
                              >
                                {technology?.name || `#${technologyId}`}
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-xs text-gray-500">
                            No technologies
                          </span>
                        )}

                        {service.technologies?.length > 3 && (
                          <span className="text-xs text-gray-500">
                            +{service.technologies.length - 3} more
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          service.is_active
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-gray-500/10 text-gray-400"
                        }`}
                      >
                        {service.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(service)}
                          className="flex items-center gap-2 rounded-lg border border-[#26382d] px-3 py-2 text-xs text-gray-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
                        >
                          <FiEdit2 size={14} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleStatus(service)}
                          className="rounded-lg border border-[#26382d] px-3 py-2 text-xs text-gray-300 transition hover:text-emerald-400"
                        >
                          {service.is_active ? "Deactivate" : "Activate"}
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteService(service)}
                          disabled={deletingId === service.id}
                          className="flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                        >
                          <FiTrash2 size={14} />
                          {deletingId === service.id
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
            aria-labelledby="service-modal-title"
            className="my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#26382d] bg-[#111915] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1c2a22] px-6 py-5">
              <div>
                <h2
                  id="service-modal-title"
                  className="text-lg font-semibold text-white"
                >
                  {editingId ? "Edit Service" : "Add Service"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {editingId
                    ? "Update your service information."
                    : "Add a new service to your portfolio."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                aria-label="Close modal"
                className="rounded-lg p-2 text-gray-400 transition hover:bg-[#1b2920] hover:text-white disabled:opacity-50"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {error && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Service Title *
                </label>

                <input
                  required
                  autoFocus
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Full-Stack Development"
                  className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Description *
                </label>

                <textarea
                  required
                  rows={4}
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the service you offer..."
                  className="w-full resize-y rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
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
                  className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Use the icon format supported by your portfolio frontend.
                </p>
              </div>

              {/* Technologies */}
              <div>
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-300">
                    Technologies
                  </label>

                  <p className="mt-1 text-xs text-gray-500">
                    Select the technologies related to this service.
                  </p>
                </div>

                {technologies.length === 0 ? (
                  <p className="rounded-xl border border-[#26382d] bg-[#0b120e] p-4 text-sm text-gray-500">
                    No technologies available. Add technologies first.
                  </p>
                ) : (
                  <div className="grid max-h-44 grid-cols-2 gap-2 overflow-y-auto rounded-xl border border-[#26382d] bg-[#0b120e] p-3">
                    {technologies.map((technology) => (
                      <label
                        key={technology.id}
                        className="flex cursor-pointer items-center gap-2 rounded-lg p-2 transition hover:bg-[#17231b]"
                      >
                        <input
                          type="checkbox"
                          checked={form.technologies.includes(technology.id)}
                          onChange={() =>
                            handleTechnologyChange(technology.id)
                          }
                          className="h-4 w-4 accent-emerald-500"
                        />

                        <span className="text-sm text-gray-300">
                          {technology.name}
                        </span>
                      </label>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-xs text-gray-500">
                  {form.technologies.length} selected
                </p>
              </div>

              {/* Active status */}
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
                    Active Service
                  </span>

                  <span className="mt-1 block text-xs text-gray-500">
                    Display this service on your portfolio.
                  </span>
                </span>
              </label>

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
                      : "Add Service"}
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
