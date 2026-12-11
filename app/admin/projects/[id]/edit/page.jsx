 "use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import api from "../../../../lib/api";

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

const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const getErrorMessage = (data) => {
  if (typeof data === "string") return data;
  if (data?.detail) return data.detail;

  if (data && typeof data === "object") {
    return Object.entries(data).map(([field, messages]) => {
        const message = Array.isArray(messages)
          ? messages.join(", ")
          : String(messages);
        return `${field}: ${message}`;
      }).join(" | ");
  }

  return "Something went wrong. Please try again.";
};

export default function EditProjectPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id;

  const [form, setForm] = useState(initialForm);
  const [technologies, setTechnologies] = useState([]);
  const [coverImage, setCoverImage] = useState(null);
  const [currentCoverImage, setCurrentCoverImage] = useState("");
  const [preview, setPreview] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedTechnologyIds = useMemo(() => new Set((form.technologies || []).map((id) => String(id))),
    [form.technologies]
  );

  useEffect(() => {
    if (!projectId) return;

    let active = true;
    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const [projectResponse, technologiesResponse] = await Promise.all([
          api.get(`/api/admin/projects/${projectId}/`),
          api.get("/api/admin/technologies/"),
        ]);

        if (!active) return;

        const project = projectResponse.data;
        const technologyData = technologiesResponse.data;
        const technologyList = Array.isArray(technologyData) ? technologyData : technologyData?.results || [];

        setTechnologies(technologyList);

        // The serializer normally returns primary-key IDs. Normalize them
        // to strings so checkbox comparisons remain consistent.
        const projectTechnologyIds = (project.technologies || []).map(
          (technology) =>
            String(
              typeof technology === "object" ? technology.id : technology
            )
        );

        setForm({
          title: project.title || "",
          slug: project.slug || "",
          short_description: project.short_description || "",
          description: project.description || "",
          category: project.category || "web-development",
          type: project.type || "personal-project",
          live_url: project.live_url || "",
          github_url: project.github_url || "",
          featured: Boolean(project.featured),
          status: project.status || "draft",
          technologies: projectTechnologyIds,
        });

        setCurrentCoverImage(project.cover_image || "");
        setSlugManuallyEdited(true);
      } catch (err) {
        console.error("Failed to load project:", err);
        if (active) {
          setError(
            err.response?.data?.detail ||
              "Unable to load this project. Please try again."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, [projectId]);

  useEffect(() => {
    if (!coverImage) {
      setPreview("");
      return undefined;
    }

    const objectUrl = URL.createObjectURL(coverImage);
    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [coverImage]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "title" && !slugManuallyEdited
        ? { slug: slugify(value) }
        : {}),
    }));
  };

  const handleSlugChange = (event) => {
    setSlugManuallyEdited(true);
    setForm((previous) => ({
      ...previous,
      slug: slugify(event.target.value),
    }));
  };

  const handleTechnologyChange = (technologyId) => {
    const id = String(technologyId);

    setForm((previous) => {
      const selected = (previous.technologies || []).map(String);
      const alreadySelected = selected.includes(id);

      return {
        ...previous,
        technologies: alreadySelected
          ? selected.filter((selectedId) => selectedId !== id)
          : [...selected, id],
      };
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    setError("");
    setCoverImage(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return;

    setError("");
    setSuccess("");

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

      const formData = new FormData();
      formData.append("title", form.title.trim());
      formData.append("slug", form.slug.trim());
      formData.append("short_description", form.short_description.trim());
      formData.append("description", form.description.trim());
      formData.append("category", form.category);
      formData.append("type", form.type);
      formData.append("live_url", form.live_url.trim());
      formData.append("github_url", form.github_url.trim());
      formData.append("featured", String(form.featured));
      formData.append("status", form.status);

      /*
       * Important:
       * DRF's multipart parser treats repeated "technologies" keys as
       * a single string in this serializer setup. Indexed HTML-list keys
       * are parsed as a list for PrimaryKeyRelatedField(many=True).
       */
      form.technologies.forEach((technologyId, index) => {
        formData.append(
          `technologies[${index}]`,
          String(technologyId)
        );
      });

      if (coverImage instanceof File) {
        formData.append("cover_image", coverImage, coverImage.name);
      }

      await api.patch(
        `/api/admin/projects/${projectId}/`,
        formData
      );

      setSuccess("Project updated successfully.");
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      console.error("Failed to update project:", err);
      setError(getErrorMessage(err.response?.data));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-gray-400">
        Loading project...
      </div>
    );
  }

  if (error && !form.title) {
    return (
      <div className="space-y-4 p-6">
        <p className="text-red-400">{error}</p>
        <Link href="/admin/projects"
          className="text-emerald-400 hover:underline"
        >
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/projects" className="text-sm text-gray-400 hover:text-emerald-400">
            ← Back to projects
          </Link>

          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Edit Project
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Update your project information and settings.
          </p>
        </div>

        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-400">
          Project #{projectId}
        </span>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="space-y-5 rounded-2xl border border-[#1c2a22] bg-[#111915] p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Basic Information
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              The main details visitors will see about this project.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Project Title *
              </label>
              <input required name="title" value={form.title} onChange={handleChange} placeholder="Enter project title"
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Project Slug *
              </label>
              <input required name="slug" value={form.slug} onChange={handleSlugChange} placeholder="project-slug"
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
              <p className="mt-2 text-xs text-gray-500">
                Used in the project URL.
              </p>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Short Description *
              </label>
              <textarea required rows={3} name="short_description" value={form.short_description} onChange={handleChange} placeholder="Write a short summary..."
                className="w-full resize-y rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm text-gray-300">
                Full Description *
              </label>
              <textarea required rows={7} name="description" value={form.description} onChange={handleChange} placeholder="Describe the project..."
                className="w-full resize-y rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-2xl border border-[#1c2a22] bg-[#111915] p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Project Classification
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Organize your project into the right categories.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Category
              </label>
              <select name="category" value={form.category} onChange={handleChange}
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="web-development">Web Development</option>
                <option value="graphic-design">Graphic Design</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Project Type
              </label>
              <select name="type" value={form.type} onChange={handleChange}
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="personal-project">Personal Project</option>
                <option value="client-project">Client Project</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Publication Status
              </label>
              <select name="status" value={form.status} onChange={handleChange}
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#26382d] bg-[#0b120e] p-4">
              <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange}
                className="h-4 w-4 accent-emerald-500"
              />
              <span>
                <span className="block text-sm font-medium text-white">
                  Featured Project
                </span>
                <span className="mt-1 block text-xs text-gray-500">
                  Highlight this project on your portfolio.
                </span>
              </span>
            </label>
          </div>
        </section>

        <section className="space-y-5 rounded-2xl border border-[#1c2a22] bg-[#111915] p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-white">Technologies</h2>
            <p className="mt-1 text-sm text-gray-400">
              Select the technologies used to build this project.
            </p>
          </div>

          {technologies.length === 0 ? (
            <p className="text-sm text-gray-500">
              No technologies available. Add technologies first.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {technologies.map((technology) => (
                <label key={technology.id}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#26382d] bg-[#0b120e] p-3 transition hover:border-emerald-500/50"
                >
                  <input type="checkbox" checked={selectedTechnologyIds.has(String(technology.id))} onChange={() => handleTechnologyChange(technology.id)}
                    className="h-4 w-4 accent-emerald-500"
                  />
                  <span className="text-sm text-gray-200">
                    {technology.name}
                  </span>
                </label>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-5 rounded-2xl border border-[#1c2a22] bg-[#111915] p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-white">Project Links</h2>
            <p className="mt-1 text-sm text-gray-400">
              Add links where visitors can explore your project.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Live Website URL
              </label>
              <input type="url" name="live_url" value={form.live_url} onChange={handleChange} placeholder="https://example.com"
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                GitHub URL
              </label>
              <input type="url" name="github_url" value={form.github_url} onChange={handleChange} placeholder="https://github.com/username/project"
                className="w-full rounded-xl border border-[#26382d] bg-[#0b120e] px-4 py-3 text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-2xl border border-[#1c2a22] bg-[#111915] p-5 sm:p-7">
          <div>
            <h2 className="text-lg font-semibold text-white">Cover Image</h2>
            <p className="mt-1 text-sm text-gray-400">
              Upload a new image to replace the current cover.
            </p>
          </div>

          {(preview || currentCoverImage) && (
            <div className="overflow-hidden rounded-xl border border-[#26382d]">
              <img
                src={preview || currentCoverImage}
                alt="Project cover preview"
                className="max-h-80 w-full object-cover"
              />
            </div>
          )}

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#365443] bg-[#0b120e] p-8 text-center transition hover:border-emerald-500">
            <span className="text-sm font-medium text-white">
              {coverImage ? coverImage.name : "Choose a replacement image"}
            </span>
            <span className="mt-2 text-xs text-gray-500">
              PNG, JPG, WEBP or other image formats
            </span>
            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden"/>
          </label>
        </section>


        <div className="flex flex-wrap justify-end gap-3">
          <Link href="/admin/projects"
            className="rounded-xl border border-[#26382d] px-6 py-3 text-sm font-medium text-gray-300 transition hover:bg-[#17231b]"
          >
            Cancel
          </Link>

          <button type="submit" disabled={saving}
            className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#06110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
