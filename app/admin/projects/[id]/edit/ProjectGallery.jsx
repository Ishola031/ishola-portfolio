"use client";
import { useCallback, useEffect, useState } from "react";
import api from "../../../../lib/api";

export default function ProjectGallery({ projectId }) {
  const [images, setImages] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [displayOrder, setDisplayOrder] = useState("0");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [savingId, setSavingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadImages = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/project-images/");
      const data = response.data;
      const imageList = Array.isArray(data) ? data : data.results || [];

      const projectImages = imageList.filter((image) => String(image.project) === String(projectId))
        .sort((a, b) =>
            Number(a.display_order || 0) -
            Number(b.display_order || 0)
        );

      setImages(projectImages);
    } catch (err) {
      console.error("Failed to load project gallery:", err);
      setError(
        err.response?.data?.detail || "Unable to load project gallery."
      );
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    loadImages();
  }, [loadImages]);

  const handleUpload = async () => {
    if (!imageFile) {
      setError("Please select an image.");
      return;
    }

    if (!(imageFile instanceof File)) {
      setError("The selected image is not a valid file.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setSuccess("");

      const formData = new FormData();

      formData.append("project", String(projectId));
      formData.append("image", imageFile);
      formData.append("caption", caption.trim());
      formData.append("display_order", String(displayOrder || 0));

      console.log("Uploading image:", imageFile);
      console.log("Is actual File:", imageFile instanceof File);

      const response = await api.post("/api/admin/project-images/",formData);
      setImages((previous) =>
        [...previous, response.data].sort(
          (a, b) =>
            Number(a.display_order || 0) -
            Number(b.display_order || 0)
        )
      );

      setImageFile(null);
      setCaption("");
      setDisplayOrder(String(images.length + 1));

      const fileInput = document.getElementById("gallery-image-input");

      if (fileInput) {
        fileInput.value = "";
      }

      setSuccess("Gallery image uploaded successfully.");
    } catch (err) {
      console.error(
        "Gallery upload failed:",
        err.response?.data || err
      );

      const data = err.response?.data;

      setError(
        data?.image?.[0] ||
        data?.detail ||
        "Unable to upload gallery image."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (image) => {
    try {
      setSavingId(image.id);
      setError("");
      setSuccess("");

      const response = await api.patch(
        `/api/admin/project-images/${image.id}/`,
        {
          caption: image.caption || "",
          display_order: Number(image.display_order || 0),
        }
      );

      setImages((previous) =>
        previous
          .map((item) =>
            item.id === image.id ? response.data : item
          )
          .sort(
            (a, b) =>
              Number(a.display_order || 0) -
              Number(b.display_order || 0)
          )
      );

      setSuccess("Gallery image updated.");
    } catch (err) {
      console.error("Gallery image update failed:", err);
      setError(
        err.response?.data?.detail || "Unable to update this gallery image."
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (imageId) => {
    const confirmed = window.confirm("Are you sure you want to delete this gallery image?");
    if (!confirmed) return;

    try {
      setDeletingId(imageId);
      setError("");
      setSuccess("");

      await api.delete(`/api/admin/project-images/${imageId}/`);

      setImages((previous) =>
        previous.filter((image) => image.id !== imageId)
      );

      setSuccess("Gallery image deleted.");
    } catch (err) {
      console.error("Gallery image deletion failed:", err);
      setError(
        err.response?.data?.detail || "Unable to delete this gallery image."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const updateLocalImage = (imageId, field, value) => {
    setImages((previous) =>
      previous.map((image) =>
        image.id === imageId ? { ...image, [field]: value } : image
      )
    );
  };

  return (
    <section className="space-y-6 rounded-2xl border border-[#1c2a22] bg-[#111915] p-5 sm:p-7">
      <div>
        <h2 className="text-lg font-semibold text-white">
          Project Gallery
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          Manage additional images displayed with this project.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400">
          {success}
        </div>
      )}

      {/* Upload section: deliberately not a form */}
      <div className="space-y-4 rounded-xl border border-[#26382d] bg-[#0b120e] p-4">
        <h3 className="font-medium text-white">Add Gallery Image</h3>

        <div>
          <label htmlFor="gallery-image-input" className="mb-2 block text-sm text-gray-300">
            Select Image *
          </label>

          <input id="gallery-image-input" type="file" accept="image/*" onChange={(event) => {
              const file = event.target.files?.[0];

              if (file && !file.type.startsWith("image/")) {
                setError("Please select a valid image.");
                event.target.value = "";
                setImageFile(null);
                return;
              }

              setError("");
              setImageFile(file || null);
            }}
            className="block w-full text-sm text-gray-400 file:mr-4 file:rounded-lg file:border-0 file:bg-emerald-500/10 file:px-4 file:py-2 file:font-medium file:text-emerald-400 hover:file:bg-emerald-500/20"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Caption
            </label>
            <input value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Describe this image"
              className="w-full rounded-xl border border-[#26382d] bg-[#111915] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Display Order
            </label>
            <input type="number" min="0" value={displayOrder} onChange={(event) => setDisplayOrder(event.target.value)}
              className="w-full rounded-xl border border-[#26382d] bg-[#111915] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button type="button" onClick={handleUpload} disabled={uploading || !imageFile}
          className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#06110b] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </div>

      {/* Existing gallery images */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-white">Gallery Images</h3>
          <span className="text-xs text-gray-500">
            {images.length} {images.length === 1 ? "image" : "images"}
          </span>
        </div>

        {loading ? (
          <p className="py-6 text-center text-sm text-gray-400">
            Loading gallery...
          </p>
        ) : images.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#365443] p-8 text-center">
            <p className="text-sm text-gray-400">
              No gallery images have been added to this project yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {images.map((image) => (
              <div key={image.id} className="overflow-hidden rounded-xl border border-[#26382d] bg-[#0b120e]">
                <img src={image.image} alt={image.caption || "Project gallery image"} className="h-48 w-full object-cover"/>

                <div className="space-y-3 p-4">
                  <div>
                    <label className="mb-2 block text-xs text-gray-400">
                      Caption
                    </label>
                    <input value={image.caption || ""} onChange={(event) => updateLocalImage(image.id,"caption",event.target.value)}
                      className="w-full rounded-lg border border-[#26382d] bg-[#111915] px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-gray-400">
                      Display Order
                    </label>
                    <input type="number" min="0" value={image.display_order ?? 0} onChange={(event) => updateLocalImage(image.id,"display_order",event.target.value)}
                      className="w-full rounded-lg border border-[#26382d] bg-[#111915] px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => handleUpdate(image)} disabled={savingId === image.id || deletingId === image.id}
                      className="flex-1 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-400 transition hover:bg-emerald-500/20 disabled:opacity-50"
                    >
                      {savingId === image.id ? "Saving..." : "Save Changes"}
                    </button>

                    <button type="button" onClick={() => handleDelete(image.id)} disabled={deletingId === image.id || savingId === image.id}
                      className="rounded-lg border border-red-500/20 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                      {deletingId === image.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
