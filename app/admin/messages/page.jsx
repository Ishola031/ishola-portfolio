"use client";

import { useCallback, useEffect, useState } from "react";
import {FiMail, FiSearch, FiEye, FiTrash2, FiX, FiRefreshCw, FiInbox, FiCheckCircle, FiArchive, FiClock, FiUser, FiCalendar,} from "react-icons/fi";
import api from "../../lib/api";

const statusOptions = [
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
];

const statusStyles = {
  new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  read: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  replied: "bg-[#01bb88]/10 text-[#01bb88] border-[#01bb88]/20",
  archived: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [selectedMessage, setSelectedMessage] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/messages/");
      const data = response.data;

      setMessages(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Failed to load messages:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load messages. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const updateMessageStatus = async (message, newStatus) => {
    if (message.status === newStatus) return;

    try {
      setUpdating(true);
      setError("");

      await api.patch(`/api/admin/messages/${message.id}/`, {
        status: newStatus,
      });

      const updatedMessage = {
        ...message,
        status: newStatus,
      };

      setMessages((previous) =>
        previous.map((item) =>
          item.id === message.id ? updatedMessage : item
        )
      );

      if (selectedMessage?.id === message.id) {
        setSelectedMessage(updatedMessage);
      }
    } catch (err) {
      console.error("Failed to update message:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to update message status."
      );
    } finally {
      setUpdating(false);
    }
  };

  const openMessage = async (message) => {
    setSelectedMessage(message);

    // Automatically mark new messages as read.
    if (message.status === "new") {
      await updateMessageStatus(message, "read");
    }
  };

  const deleteMessage = async (message) => {
    const confirmed = window.confirm(`Are you sure you want to delete the message from ${message.name}?`);

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      await api.delete(`/api/admin/messages/${message.id}/`);

      setMessages((previous) =>
        previous.filter((item) => item.id !== message.id)
      );

      setSelectedMessage(null);
    } catch (err) {
      console.error("Failed to delete message:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to delete message. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  const filteredMessages = messages.filter((message) => {
    const searchValue = search.toLowerCase();

    const matchesSearch = [
      message.name,
      message.email,
      message.subject,
      message.message,
    ].some((value) =>
      value?.toLowerCase().includes(searchValue)
    );

    const matchesFilter =
      filter === "all" || message.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalNew = messages.filter((message) => message.status === "new").length;
  const totalRead = messages.filter((message) => message.status === "read").length;
  const totalReplied = messages.filter((message) => message.status === "replied").length;
  const totalArchived = messages.filter((message) => message.status === "archived").length;

  return (
    <div className="min-h-screen bg-[#090D0B] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[#01bb88]">
            <FiMail />
            <span>Communication</span>
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl">
            Contact Messages
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            Manage messages submitted through your portfolio.
          </p>
        </div>

        <button onClick={loadMessages} disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#26372d] bg-[#111915] px-5 py-3 text-sm font-medium text-gray-300 transition hover:border-[#01bb88] hover:text-[#01bb88] disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <span>{error}</span>

          <button onClick={() => setError("")}>
            <FiX />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Messages"
          value={messages.length}
          icon={<FiInbox />}
        />

        <StatCard
          title="New Messages"
          value={totalNew}
          icon={<FiMail />}
          highlight
        />

        <StatCard
          title="Read Messages"
          value={totalRead}
          icon={<FiEye />}
        />

        <StatCard
          title="Replied"
          value={totalReplied}
          icon={<FiCheckCircle />}
        />
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#1b2921] bg-[#111915] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email, subject..."
            className="w-full rounded-xl border border-[#26372d] bg-[#090D0B] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { value: "all", label: "All" },
            { value: "new", label: "New" },
            { value: "read", label: "Read" },
            { value: "replied", label: "Replied" },
            { value: "archived", label: "Archived" },
          ].map((item) => (
            <button key={item.value} onClick={() => setFilter(item.value)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                filter === item.value
                  ? "bg-[#01bb88]/15 text-[#01bb88]"
                  : "bg-[#090D0B] text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="overflow-hidden rounded-2xl border border-[#1b2921] bg-[#111915]">
        <div className="flex items-center justify-between border-b border-[#1b2921] px-5 py-4">
          <h2 className="font-semibold">Inbox</h2>

          <span className="text-sm text-gray-500">
            {filteredMessages.length} messages
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-400">
            Loading messages...
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="p-12 text-center">
            <FiInbox className="mx-auto mb-3 text-3xl text-gray-600" />

            <p className="font-medium text-gray-300">
              No messages found
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Your messages will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#1b2921]">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                className={`flex flex-col gap-4 p-5 transition hover:bg-[#17221b]/60 sm:flex-row sm:items-center sm:justify-between ${
                  message.status === "new"
                    ? "bg-[#01bb88]/2.5"
                    : ""
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#01bb88]/10 font-semibold text-[#01bb88]">
                    {message.name?.charAt(0)?.toUpperCase() || "?"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3
                        className={`text-sm ${message.status === "new"
                            ? "font-bold text-white"
                            : "font-medium text-gray-300"
                        }`}
                      >
                        {message.name}
                      </h3>

                      <StatusBadge status={message.status} />
                    </div>

                    <p className="mb-1 text-xs text-gray-500">
                      {message.email}
                    </p>

                    <p className="truncate text-sm font-medium text-gray-300">
                      {message.subject}
                    </p>

                    <p className="mt-1 line-clamp-1 text-sm text-gray-500">
                      {message.message}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-gray-600">
                      <FiClock size={12} />
                      {message.created_at ? new Date(message.created_at).toLocaleString() : "Date unavailable"}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-14 sm:pl-0">
                  <button onClick={() => openMessage(message)} title="View message"
                    className="flex items-center gap-2 rounded-lg border border-[#26372d] px-3 py-2 text-sm text-gray-400 transition hover:border-[#01bb88] hover:text-[#01bb88]"
                  >
                    <FiEye />
                    View
                  </button>

                  <button onClick={() => deleteMessage(message)} title="Delete message"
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

      {/* Message Details Modal */}
      {selectedMessage && (
        <div onMouseDown={(e) => {
            if (e.target === e.currentTarget && !updating && !deleting) {
              setSelectedMessage(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#26372d] bg-[#111915] shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 flex items-center justify-between border-b border-[#26372d] bg-[#111915] px-6 py-5">
              <div>
                <h2 className="text-xl font-bold">
                  Message Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  View and manage this contact message.
                </p>
              </div>

              <button onClick={() => setSelectedMessage(null)} disabled={updating || deleting}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-[#1b2921] hover:text-white"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* Sender Information */}
              <div className="rounded-xl border border-[#26372d] bg-[#090D0B] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#01bb88]/10 text-lg font-semibold text-[#01bb88]">
                    {selectedMessage.name
                      ?.charAt(0)
                      ?.toUpperCase() || "?"}
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      {selectedMessage.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      {selectedMessage.email}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#26372d] pt-4 text-sm">
                  <div className="flex items-center gap-3 text-gray-400">
                    <FiUser className="text-[#01bb88]" />
                    <span>{selectedMessage.name}</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-400">
                    <FiMail className="text-[#01bb88]" />
                    <a href={`mailto:${selectedMessage.email}`}
                      className="break-all transition hover:text-[#01bb88]"
                    >
                      {selectedMessage.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-gray-400">
                    <FiCalendar className="text-[#01bb88]" />
                    <span>
                      {selectedMessage.created_at ? new Date(selectedMessage.created_at).toLocaleString() : "Date unavailable"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Subject
                </p>

                <h3 className="text-lg font-semibold text-white">
                  {selectedMessage.subject}
                </h3>
              </div>

              {/* Message Body */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Message
                </p>

                <div className="whitespace-pre-wrap rounded-xl border border-[#26372d] bg-[#090D0B] p-5 text-sm leading-7 text-gray-300">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Message Status
                </label>

                <select value={selectedMessage.status} disabled={updating} onChange={(e) =>updateMessageStatus(selectedMessage,e.target.value)}
                  className="w-full rounded-xl border border-[#26372d] bg-[#090D0B] px-4 py-3 text-sm text-white outline-none transition focus:border-[#01bb88] disabled:opacity-50"
                >
                  {statusOptions.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>

                {updating && (
                  <p className="mt-2 text-xs text-[#01bb88]">
                    Updating status...
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#26372d] pt-5 sm:flex-row sm:justify-between">
                <button onClick={() => deleteMessage(selectedMessage)} disabled={deleting || updating}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  <FiTrash2 />
                  {deleting ? "Deleting..." : "Delete Message"}
                </button>

                <div className="flex gap-3">
                  <button onClick={() => setSelectedMessage(null)} disabled={deleting || updating}
                    className="flex-1 rounded-xl border border-[#26372d] px-5 py-3 text-sm font-medium text-gray-300 transition hover:bg-[#1b2921] sm:flex-none"
                  >
                    Close
                  </button>

                  <a href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(`Re: ${selectedMessage.subject || "Your message"}`)}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#01bb88] px-5 py-3 text-sm font-semibold text-[#07110d] transition hover:bg-[#00a879] sm:flex-none"
                  >
                    <FiMail />
                    Reply
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, highlight = false }) {
  return (
    <div
      className={`rounded-2xl border bg-[#111915] p-5 ${highlight
          ? "border-[#01bb88]/30"
          : "border-[#1b2921]"
      }`}
    >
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

function StatusBadge({ status }) {
  const label =
    statusOptions.find((item) => item.value === status)?.label ||
    status;

  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusStyles[status] || "border-gray-500/20 bg-gray-500/10 text-gray-400"}`}
    >
      {label}
    </span>
  );
}