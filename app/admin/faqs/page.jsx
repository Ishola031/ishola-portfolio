
"use client";

import { useCallback, useEffect, useState } from "react";
import {FiPlus, FiX, FiSearch, FiEdit2, FiTrash2, FiHelpCircle, FiCheckCircle, FiEyeOff,} from "react-icons/fi";
import api from "../../lib/api";

const emptyForm = {
  question: "",
  answer: "",
  is_active: true,
};

export default function FAQsPage() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadFAQs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/faqs/");
      const data = response.data;

      setFaqs(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to load FAQs:", err);
      setError(
        err.response?.data?.detail ||
          "Unable to load FAQs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFAQs();
  }, [loadFAQs]);

  const openCreateModal = () => {
    setEditingFAQ(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEditModal = (faq) => {
    setEditingFAQ(faq);
    setForm({
      question: faq.question || "",
      answer: faq.answer || "",
      is_active: faq.is_active,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingFAQ(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.question.trim() || !form.answer.trim()) {
      setError("Please provide both a question and an answer.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        question: form.question.trim(),
        answer: form.answer.trim(),
        is_active: form.is_active,
      };

      if (editingFAQ) {
        await api.patch(`/api/admin/faqs/${editingFAQ.id}/`, payload);
      } else {
        await api.post("/api/admin/faqs/", payload);
      }

      closeModal();
      await loadFAQs();
    } catch (err) {
      console.error("Failed to save FAQ:", err);

      const responseData = err.response?.data;
      setError(
        responseData?.detail ||
          responseData?.question?.[0] ||
          responseData?.answer?.[0] ||
          "Unable to save FAQ. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (faq) => {
    try {
      await api.patch(`/api/admin/faqs/${faq.id}/`, {
        is_active: !faq.is_active,
      });

      setFaqs((previous) => previous.map((item) =>
          item.id === faq.id
            ? { ...item, is_active: !item.is_active }
            : item
        )
      );
    } catch (err) {
      console.error("Failed to update FAQ status:", err);
      setError("Unable to update FAQ status.");
    }
  };

  const deleteFAQ = async (faq) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${faq.question}"?`);

    if (!confirmed) return;

    try {
      await api.delete(`/api/admin/faqs/${faq.id}/`);

      setFaqs((previous) =>
        previous.filter((item) => item.id !== faq.id)
      );
    } catch (err) {
      console.error("Failed to delete FAQ:", err);
      setError("Unable to delete FAQ. Please try again.");
    }
  };

  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch = faq.question?.toLowerCase().includes(search.toLowerCase()) || faq.answer?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "all" || (filter === "active" && faq.is_active) || (filter === "inactive" && !faq.is_active);
    return matchesSearch && matchesFilter;
  });

  const totalActive = faqs.filter((faq) => faq.is_active).length;
  const totalInactive = faqs.length - totalActive;

  return (
    <div className="min-h-screen bg-[#090D0B] p-4 text-white sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[#01bb88]">
            <FiHelpCircle />
            <span>Content Management</span>
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">
            FAQs
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage frequently asked questions on your portfolio.
          </p>
        </div>

        <button onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#01bb88] px-5 py-3 font-semibold text-[#07110d] transition hover:bg-[#00a879]"
        >
          <FiPlus size={18} />
          Add FAQ
        </button>
      </div>

      {/* Error Message */}
      {error && !modalOpen && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <span>{error}</span>
          <button onClick={() => setError("")}>
            <FiX />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total FAQs"
          value={faqs.length}
          icon={<FiHelpCircle />}
        />
        <StatCard
          title="Active FAQs"
          value={totalActive}
          icon={<FiCheckCircle />}
        />
        <StatCard
          title="Inactive FAQs"
          value={totalInactive}
          icon={<FiEyeOff />}
        />
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#1b2921] bg-[#111915] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search questions or answers..."
            className="w-full rounded-xl border border-[#26372d] bg-[#090D0B] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["all", "active", "inactive"].map((item) => (
            <button key={item} onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 text-sm capitalize transition ${
                filter === item
                  ? "bg-[#01bb88]/15 text-[#01bb88]"
                  : "bg-[#090D0B] text-gray-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ List */}
      <div className="overflow-hidden rounded-2xl border border-[#1b2921] bg-[#111915]">
        <div className="flex items-center justify-between border-b border-[#1b2921] px-5 py-4">
          <h2 className="font-semibold">All Questions</h2>
          <span className="text-sm text-gray-500">
            {filteredFAQs.length} FAQs
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-400">
            Loading FAQs...
          </div>
        ) : filteredFAQs.length === 0 ? (
          <div className="p-12 text-center">
            <FiHelpCircle className="mx-auto mb-3 text-3xl text-gray-600" />
            <p className="font-medium text-gray-300">
              No FAQs found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Add a new FAQ or adjust your search.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#1b2921]">
            {filteredFAQs.map((faq) => (
              <div key={faq.id}
                className="flex flex-col gap-4 p-5 transition hover:bg-[#17221b]/60 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-white">
                      {faq.question}
                    </h3>

                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                        faq.is_active
                          ? "bg-[#01bb88]/10 text-[#01bb88]"
                          : "bg-gray-500/10 text-gray-400"
                      }`}
                    >
                      {faq.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-6 text-gray-400">
                    {faq.answer}
                  </p>

                  {faq.created_at && (
                    <p className="mt-3 text-xs text-gray-600">
                      Created{" "}
                      {new Date(faq.created_at).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button onClick={() => toggleStatus(faq)} title={faq.is_active ? "Deactivate FAQ" : "Activate FAQ"}
                    className="rounded-lg border border-[#26372d] p-2.5 text-gray-400 transition hover:border-[#01bb88] hover:text-[#01bb88]"
                  >
                    {faq.is_active ? <FiEyeOff /> : <FiCheckCircle />}
                  </button>

                  <button onClick={() => openEditModal(faq)} title="Edit FAQ"
                    className="rounded-lg border border-[#26372d] p-2.5 text-gray-400 transition hover:border-[#01bb88] hover:text-[#01bb88]"
                  >
                    <FiEdit2 />
                  </button>

                  <button onClick={() => deleteFAQ(faq)} title="Delete FAQ"
                    className="rounded-lg border border-[#26372d] p-2.5 text-gray-400 transition hover:border-red-500 hover:text-red-400"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#26372d] bg-[#111915] shadow-2xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-[#26372d] bg-[#111915] px-6 py-5">
              <div>
                <h2 className="text-xl font-bold">
                  {editingFAQ ? "Edit FAQ" : "Add New FAQ"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {editingFAQ
                    ? "Update this frequently asked question."
                    : "Create a new question and answer."}
                </p>
              </div>

              <button onClick={closeModal} disabled={saving}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-[#1b2921] hover:text-white disabled:opacity-50"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {error && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Question
                </label>

                <input type="text" name="question" value={form.question} onChange={handleChange} placeholder="Enter the frequently asked question"
                  required
                  className="w-full rounded-xl border border-[#26372d] bg-[#090D0B] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Answer
                </label>

                <textarea name="answer" value={form.answer} onChange={handleChange} placeholder="Write the answer..." rows={6} required
                  className="w-full resize-y rounded-xl border border-[#26372d] bg-[#090D0B] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#26372d] bg-[#090D0B] p-4">
                <div>
                  <p className="text-sm font-medium text-white">
                    Active FAQ
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Display this FAQ on your portfolio website.
                  </p>
                </div>

                <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange}
                  className="h-5 w-5 accent-[#01bb88]"
                />
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-[#26372d] pt-5 sm:flex-row sm:justify-end">
                <button type="button" onClick={closeModal} disabled={saving}
                  className="rounded-xl border border-[#26372d] px-5 py-3 text-sm font-medium text-gray-300 transition hover:bg-[#1b2921] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button type="submit" disabled={saving}
                  className="rounded-xl bg-[#01bb88] px-6 py-3 text-sm font-semibold text-[#07110d] transition hover:bg-[#00a879] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingFAQ
                    ? "Save Changes"
                    : "Create FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-[#1b2921] bg-[#111915] p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-400">{title}</p>
        <span className="rounded-xl bg-[#01bb88]/10 p-3 text-[#01bb88]">
          {icon}
        </span>
      </div>

      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
