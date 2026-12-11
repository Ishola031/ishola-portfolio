
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  FiArrowLeft,
  FiImage,
  FiX,
  FiSave,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";
import api from "../../../lib/api";

const initialForm = {
  title: "",
  slug: "",
  short_description: "",
  description: "",
  category: "web-development",
  type: "personal-project",
  live_url: "",
  github_url: "",
  featured: false,
  status: "draft",
  technologies: [],
};

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getErrorMessage(error) {
  const data = error.response?.data;

  if (typeof data === "string") return data;
  if (data?.detail) return data.detail;
  if (data?.message) return data.message;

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

  return error.message || "Something went wrong. Please try again.";
}

export default function NewProjectPage() {
  const router = useRouter();

  const [form, setForm] = useState(initialForm);
  const [technologies, setTechnologies] = useState([]);
  const [coverImage, setCoverImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loadingTechnologies, setLoadingTechnologies] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);

  // Fetch available technologies.
  useEffect(() => {
    let active = true;

    const fetchTechnologies = async () => {
      try {
        const response = await api.get("/api/admin/technologies/");
        const data = response.data;

        if (active) {
          setTechnologies(
            Array.isArray(data) ? data : data.results || []
          );
        }
      } catch (err) {
        console.error("Technologies API error:", err);

        if (active) {
          setError(
            "Unable to load technologies. Please refresh the page."
          );
        }
      } finally {
        if (active) {
          setLoadingTechnologies(false);
        }
      }
    };

    fetchTechnologies();

    return () => {
      active = false;
    };
  }, []);

  // Generate image preview.
  useEffect(() => {
    if (!coverImage) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(coverImage);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [coverImage]);

  const updateField = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleTitleChange = (value) => {
    setForm((current) => ({
      ...current,
      title: value,
      slug: slugEdited ? current.slug : createSlug(value),
    }));
  };

  // Select or deselect technologies.
  const toggleTechnology = (technologyId) => {
    const id = String(technologyId);

    setForm((current) => {
      const selected = current.technologies.map(String);
      const exists = selected.includes(id);

      return {
        ...current,
        technologies: exists
          ? selected.filter((item) => item !== id)
          : [...selected, id],
      };
    });
  };

  // Validate selected cover image.
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    setError("");
    setCoverImage(file);
  };

  const removeImage = () => {
    setCoverImage(null);
  };

  // Submit project.
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Please enter a project title.");
      return;
    }

    if (!form.slug.trim()) {
      setError("Please enter a project slug.");
      return;
    }

    if (!form.short_description.trim()) {
      setError("Please enter a short description.");
      return;
    }

    if (!form.description.trim()) {
      setError("Please enter the project description.");
      return;
    }

    try {
      setSaving(true);

      const payload = new FormData();

      payload.append("title", form.title.trim());
      payload.append("slug", form.slug.trim());
      payload.append(
        "short_description",
        form.short_description.trim()
      );
      payload.append("description", form.description.trim());
      payload.append("category", form.category);
      payload.append("type", form.type);
      payload.append("live_url", form.live_url.trim());
      payload.append("github_url", form.github_url.trim());
      payload.append("featured", String(form.featured));
      payload.append("status", form.status);

      // Append actual image file.
      if (coverImage instanceof File) {
        payload.append("cover_image", coverImage);
      }

      // Append selected technology IDs.
      form.technologies.forEach((technologyId) => {
        payload.append("technologies", String(technologyId));
      });

      console.log("Project form data:", {
        title: form.title,
        technologies: form.technologies,
        coverImage: coverImage?.name || null,
      });

      await api.post("/api/admin/projects/", payload, {
        headers: {
          "Content-Type": undefined,
        },
      });

      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      console.error(
        "Create project error:",
        err.response?.data || err
      );

      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-275 space-y-8">
      {/* Header */}
      <section>
        <Link
          href="/admin/projects"
          className="mb-5 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#01bb88]"
        >
          <FiArrowLeft size={16} />
          Back to Projects
        </Link>

        <p className="mb-2 text-sm font-medium text-[#01bb88]">
          Portfolio Management
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Add New Project
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Add a new project to your portfolio.
        </p>
      </section>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <FiAlertCircle
            size={18}
            className="mt-0.5 shrink-0 text-red-400"
          />

          <p className="text-sm leading-6 text-red-300">{error}</p>

          <button
            type="button"
            onClick={() => setError("")}
            className="ml-auto text-gray-500 hover:text-white"
            aria-label="Dismiss error"
          >
            <FiX size={17} />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic information */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">
              Basic Information
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Enter the main details about your project.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Project Title <span className="text-red-400">*</span>
              </label>

              <input
                type="text"
                required
                value={form.title}
                onChange={(event) =>
                  handleTitleChange(event.target.value)
                }
                placeholder="e.g. E-commerce Website"
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Project Slug <span className="text-red-400">*</span>
              </label>

              <input
                type="text"
                required
                value={form.slug}
                onChange={(event) => {
                  setSlugEdited(true);
                  updateField("slug", createSlug(event.target.value));
                }}
                placeholder="e-commerce-website"
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />

              <p className="mt-2 text-[11px] text-gray-600">
                Automatically generated from the project title. You can edit it.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Short Description <span className="text-red-400">*</span>
              </label>

              <textarea
                required
                rows={3}
                value={form.short_description}
                onChange={(event) =>
                  updateField("short_description", event.target.value)
                }
                placeholder="A short summary of this project..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Full Description <span className="text-red-400">*</span>
              </label>

              <textarea
                required
                rows={7}
                value={form.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                placeholder="Describe the project, its features, technologies, and your contribution..."
                className="w-full resize-y rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />
            </div>
          </div>
        </section>

        {/* Project classification */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">
              Project Classification
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Organize your project into the appropriate categories.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Category
              </label>

              <select
                value={form.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-gray-300 outline-none focus:border-[#01bb88]/50"
              >
                <option value="web-development">Web Development</option>
                <option value="graphic-design">Graphic Design</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Project Type
              </label>

              <select
                value={form.type}
                onChange={(event) =>
                  updateField("type", event.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-gray-300 outline-none focus:border-[#01bb88]/50"
              >
                <option value="personal-project">Personal Project</option>
                <option value="client-project">Client Project</option>
              </select>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">
              Project Cover Image
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Upload the main image displayed on your project card.
            </p>
          </div>

          {imagePreview ? (
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <img
                src={imagePreview}
                alt="Project cover preview"
                className="max-h-87.5 w-full object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                aria-label="Remove cover image"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-500"
              >
                <FiX size={18} />
              </button>
            </div>
          ) : (
            <label className="flex min-h-55 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#0c120f] px-5 text-center transition hover:border-[#01bb88]/50">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#01bb88]/10 text-[#01bb88]">
                <FiImage size={25} />
              </div>

              <span className="text-sm font-medium text-gray-300">
                Click to upload cover image
              </span>

              <span className="mt-2 text-xs text-gray-600">
                Select an image from your device
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )}

          {coverImage && (
            <p className="mt-3 text-xs text-gray-500">
              Selected: {coverImage.name}
            </p>
          )}
        </section>

        {/* Technologies */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">
              Technologies Used
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Select the technologies used to build this project.
            </p>
          </div>

          {loadingTechnologies ? (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <FiLoader className="animate-spin" size={15} />
              Loading technologies...
            </div>
          ) : technologies.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {technologies.map((technology) => {
                const selected = form.technologies
                  .map(String)
                  .includes(String(technology.id));

                return (
                  <label
                    key={technology.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
                      selected
                        ? "border-[#01bb88]/40 bg-[#01bb88]/[0.07]"
                        : "border-white/[0.07] bg-[#0c120f] hover:border-white/20"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() =>
                        toggleTechnology(technology.id)
                      }
                      className="h-4 w-4 accent-[#01bb88]"
                    />

                    <span className="text-sm text-gray-300">
                      {technology.name}
                    </span>
                  </label>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No technologies found. Add technologies before creating this project.
            </p>
          )}

          <p className="mt-4 text-xs text-gray-600">
            {form.technologies.length} technology
            {form.technologies.length === 1 ? "" : "ies"} selected
          </p>
        </section>

        {/* Project links */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">
              Project Links
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Add links where visitors can explore your work.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Live Project URL
              </label>

              <input
                type="url"
                value={form.live_url}
                onChange={(event) =>
                  updateField("live_url", event.target.value)
                }
                placeholder="https://example.com"
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium text-gray-300">
                GitHub Repository URL
              </label>

              <input
                type="url"
                value={form.github_url}
                onChange={(event) =>
                  updateField("github_url", event.target.value)
                }
                placeholder="https://github.com/username/project"
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#01bb88]/50"
              />
            </div>
          </div>
        </section>

        {/* Publishing options */}
        <section className="rounded-2xl border border-white/[0.07] bg-[#111915] p-5 sm:p-6">
          <div className="mb-6">
            <h2 className="text-base font-semibold text-white">
              Publishing Options
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Choose how this project should appear on your portfolio.
            </p>
          </div>

          <div className="space-y-5">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) =>
                  updateField("featured", event.target.checked)
                }
                className="mt-1 h-4 w-4 accent-[#01bb88]"
              />

              <span>
                <span className="block text-sm font-medium text-gray-200">
                  Featured Project
                </span>

                <span className="mt-1 block text-xs text-gray-500">
                  Highlight this project in your featured portfolio section.
                </span>
              </span>
            </label>

            <div>
              <label className="mb-2 block text-xs font-medium text-gray-300">
                Publication Status
              </label>

              <select
                value={form.status}
                onChange={(event) =>
                  updateField("status", event.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-[#0c120f] px-4 py-3 text-sm text-gray-300 outline-none focus:border-[#01bb88]/50 sm:max-w-xs"
              >
                <option value="draft">Save as Draft</option>
                <option value="published">Publish Project</option>
              </select>
            </div>
          </div>
        </section>

        {/* Form actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-white/[0.07] pt-5 sm:flex-row">
          <Link
            href="/admin/projects"
            className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm font-medium text-gray-300 transition hover:border-white/20 hover:text-white"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving || loadingTechnologies}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#01bb88] px-6 py-3 text-sm font-semibold text-[#06120d] transition hover:bg-[#00a979] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <>
                <FiLoader className="animate-spin" size={16} />
                Saving Project...
              </>
            ) : (
              <>
                <FiSave size={16} />
                Save Project
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
