"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FiSettings,
  FiGlobe,
  FiUser,
  FiImage,
  FiMail,
  FiShare2,
  FiSearch,
  FiSave,
  FiRefreshCw,
  FiPlus,
  FiTrash2,
  FiUpload,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import PushNotificationSettings from "../components/PushNotificationSettings";

import api from "../../lib/api";

const sections = [
  { id: "general", label: "General", icon: FiSettings },
  { id: "hero", label: "Hero Section", icon: FiImage },
  { id: "about", label: "About Section", icon: FiUser },
  { id: "contact", label: "Contact", icon: FiMail },
  { id: "social", label: "Social Links", icon: FiShare2 },
  { id: "seo", label: "SEO", icon: FiSearch },
];

const initialSettings = {
  site_name: "",
  site_description: "",
  hero_heading: "",
  hero_subheading: "",
  about_heading: "",
  about_description: "",
  profile_image: "",
  email: "",
  phone: "",
  location: "",
  social_links: {},
  seo_title: "",
  seo_description: "",
  seo_keywords: "",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(initialSettings);
  const [activeSection, setActiveSection] = useState("general");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profileImageFile, setProfileImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [socialLinks, setSocialLinks] = useState([]);

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/settings/");

      // Support either a single object or a list response.
      const data = Array.isArray(response.data)
        ? response.data[0]
        : response.data;

      const loadedSettings = {
        ...initialSettings,
        ...data,
        social_links: data?.social_links || {},
      };

      setSettings(loadedSettings);

      setImagePreview(
        loadedSettings.profile_image || ""
      );

      setSocialLinks(
        Object.entries(loadedSettings.social_links).map(
          ([platform, url]) => ({
            id: `${platform}-${Math.random()}`,
            platform,
            url: url || "",
          })
        )
      );
    } catch (err) {
      console.error("Failed to load site settings:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load site settings."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    setProfileImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSocialChange = (id, field, value) => {
    setSocialLinks((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const addSocialLink = () => {
    setSocialLinks((previous) => [
      ...previous,
      {
        id: `new-${Date.now()}`,
        platform: "",
        url: "",
      },
    ]);
  };

  const removeSocialLink = (id) => {
    setSocialLinks((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const cleanedSocialLinks = {};

      socialLinks.forEach((item) => {
        const platform = item.platform.trim();
        const url = item.url.trim();

        if (platform && url) {
          cleanedSocialLinks[platform] = url;
        }
      });

      const formData = new FormData();

      const textFields = [
        "site_name",
        "site_description",
        "hero_heading",
        "hero_subheading",
        "about_heading",
        "about_description",
        "email",
        "phone",
        "location",
        "seo_title",
        "seo_description",
        "seo_keywords",
      ];

      textFields.forEach((field) => {
        formData.append(field, settings[field] || "");
      });

      formData.append(
        "social_links",
        JSON.stringify(cleanedSocialLinks)
      );

      if (profileImageFile) {
        formData.append("profile_image", profileImageFile);
      }

      await api.patch(
        "/api/admin/settings/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setSettings((previous) => ({
        ...previous,
        social_links: cleanedSocialLinks,
      }));

      setProfileImageFile(null);
      setSuccess("Your site settings have been saved successfully.");

      await loadSettings();
    } catch (err) {
      console.error("Failed to save site settings:", err);

      const responseData = err.response?.data;

      setError(
        responseData?.detail ||
          responseData?.profile_image?.[0] ||
          responseData?.social_links?.[0] ||
          "Unable to save settings. Please check your entries."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#090D0B] text-gray-400">
        <FiRefreshCw className="mr-3 animate-spin text-[#01bb88]" />
        Loading site settings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090D0B] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-sm text-[#01bb88]">
          <FiSettings />
          <span>Configuration</span>
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">
          Site Settings
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Manage your portfolio information, content, and SEO.
        </p>
      </div>

      <PushNotificationSettings />

      {/* Notifications */}
      {error && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <FiAlertCircle />
          <span className="flex-1">{error}</span>
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      {success && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#01bb88]/20 bg-[#01bb88]/10 px-4 py-3 text-sm text-[#01bb88]">
          <FiCheckCircle />
          <span className="flex-1">{success}</span>
          <button onClick={() => setSuccess("")}>×</button>
        </div>
      )}

      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">
          {/* Settings Navigation */}
          <aside className="h-fit rounded-2xl border border-[#1b2921] bg-[#111915] p-3">
            <p className="mb-3 px-3 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Settings
            </p>

            <div className="flex gap-2 overflow-x-auto xl:flex-col">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition xl:w-full ${
                      active
                        ? "bg-[#01bb88]/10 text-[#01bb88]"
                        : "text-gray-400 hover:bg-[#17221b] hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Settings Content */}
          <div className="min-w-0 rounded-2xl border border-[#1b2921] bg-[#111915]">
            <div className="flex flex-col justify-between gap-3 border-b border-[#1b2921] px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold">
                  {sections.find(
                    (section) => section.id === activeSection
                  )?.label}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Update the information displayed on your portfolio.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#01bb88] px-5 py-3 text-sm font-semibold text-[#07110d] transition hover:bg-[#00a879] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FiSave />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

            <div className="p-6">
              {activeSection === "general" && (
                <GeneralSection
                  settings={settings}
                  handleChange={handleChange}
                />
              )}

              {activeSection === "hero" && (
                <HeroSection
                  settings={settings}
                  handleChange={handleChange}
                />
              )}

              {activeSection === "about" && (
                <AboutSection
                  settings={settings}
                  handleChange={handleChange}
                  imagePreview={imagePreview}
                  handleImageChange={handleImageChange}
                />
              )}

              {activeSection === "contact" && (
                <ContactSection
                  settings={settings}
                  handleChange={handleChange}
                />
              )}

              {activeSection === "social" && (
                <SocialSection
                  socialLinks={socialLinks}
                  handleSocialChange={handleSocialChange}
                  addSocialLink={addSocialLink}
                  removeSocialLink={removeSocialLink}
                />
              )}

              {activeSection === "seo" && (
                <SEOSection
                  settings={settings}
                  handleChange={handleChange}
                />
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

/* Reusable input */

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  help,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-300"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#26372d] bg-[#090D0B] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]"
      />

      {help && (
        <p className="mt-2 text-xs text-gray-500">{help}</p>
      )}
    </div>
  );
}

/* Reusable textarea */

function TextareaField({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
  help,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-300"
      >
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-y rounded-xl border border-[#26372d] bg-[#090D0B] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-gray-600 focus:border-[#01bb88]"
      />

      {help && (
        <p className="mt-2 text-xs text-gray-500">{help}</p>
      )}
    </div>
  );
}

/* General Information */

function GeneralSection({ settings, handleChange }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-1 font-semibold">Website Information</h3>
        <p className="text-sm text-gray-500">
          Basic information about your portfolio.
        </p>
      </div>

      <InputField
        label="Website Name"
        name="site_name"
        value={settings.site_name}
        onChange={handleChange}
        placeholder="Your portfolio name"
      />

      <TextareaField
        label="Website Description"
        name="site_description"
        value={settings.site_description}
        onChange={handleChange}
        placeholder="Describe your portfolio..."
        rows={5}
        help="A short description of your website and what you do."
      />
    </div>
  );
}

/* Hero Section */

function HeroSection({ settings, handleChange }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-1 font-semibold">Hero Content</h3>
        <p className="text-sm text-gray-500">
          Manage the main heading and introduction visitors see first.
        </p>
      </div>

      <InputField
        label="Hero Heading"
        name="hero_heading"
        value={settings.hero_heading}
        onChange={handleChange}
        placeholder="Your main introduction"
      />

      <TextareaField
        label="Hero Subheading"
        name="hero_subheading"
        value={settings.hero_subheading}
        onChange={handleChange}
        placeholder="A short introduction about yourself..."
        rows={5}
      />
    </div>
  );
}

/* About Section */

function AboutSection({
  settings,
  handleChange,
  imagePreview,
  handleImageChange,
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-1 font-semibold">About Content</h3>
        <p className="text-sm text-gray-500">
          Manage your personal introduction and profile image.
        </p>
      </div>

      <InputField
        label="About Heading"
        name="about_heading"
        value={settings.about_heading}
        onChange={handleChange}
        placeholder="About me"
      />

      <TextareaField
        label="About Description"
        name="about_description"
        value={settings.about_description}
        onChange={handleChange}
        placeholder="Write about yourself..."
        rows={8}
      />

      <div>
        <label className="mb-3 block text-sm font-medium text-gray-300">
          Profile Image
        </label>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#26372d] bg-[#090D0B]">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <FiUser className="text-4xl text-gray-600" />
            )}
          </div>

          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#26372d] bg-[#090D0B] px-4 py-3 text-sm font-medium text-gray-300 transition hover:border-[#01bb88] hover:text-[#01bb88]">
              <FiUpload />
              Choose Image

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <p className="mt-3 text-xs text-gray-500">
              Select an image to use as your portfolio profile picture.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Contact Information */

function ContactSection({ settings, handleChange }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-1 font-semibold">Contact Information</h3>
        <p className="text-sm text-gray-500">
          Manage the contact details displayed on your portfolio.
        </p>
      </div>

      <InputField
        label="Email Address"
        name="email"
        type="email"
        value={settings.email}
        onChange={handleChange}
        placeholder="your@email.com"
      />

      <InputField
        label="Phone Number"
        name="phone"
        value={settings.phone}
        onChange={handleChange}
        placeholder="Your phone number"
      />

      <InputField
        label="Location"
        name="location"
        value={settings.location}
        onChange={handleChange}
        placeholder="Your location"
      />
    </div>
  );
}

/* Social Links */

function SocialSection({
  socialLinks,
  handleSocialChange,
  addSocialLink,
  removeSocialLink,
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="mb-1 font-semibold">Social Media Links</h3>
          <p className="text-sm text-gray-500">
            Add the social platforms visitors can use to find you.
          </p>
        </div>

        <button
          type="button"
          onClick={addSocialLink}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#26372d] px-4 py-3 text-sm font-medium text-[#01bb88] transition hover:border-[#01bb88] hover:bg-[#01bb88]/5"
        >
          <FiPlus />
          Add Link
        </button>
      </div>

      {socialLinks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#26372d] p-10 text-center">
          <FiShare2 className="mx-auto mb-3 text-3xl text-gray-600" />
          <p className="text-sm text-gray-400">
            No social links added yet.
          </p>
          <p className="mt-1 text-xs text-gray-600">
            Click Add Link to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {socialLinks.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-3 rounded-xl border border-[#26372d] bg-[#090D0B] p-4 sm:grid-cols-[1fr_2fr_auto] sm:items-end"
            >
              <div>
                <label className="mb-2 block text-xs font-medium text-gray-400">
                  Platform
                </label>

                <input
                  type="text"
                  value={item.platform}
                  onChange={(e) =>
                    handleSocialChange(
                      item.id,
                      "platform",
                      e.target.value
                    )
                  }
                  placeholder="e.g. GitHub"
                  className="w-full rounded-lg border border-[#26372d] bg-[#111915] px-3 py-3 text-sm text-white outline-none focus:border-[#01bb88]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-gray-400">
                  URL
                </label>

                <input
                  type="url"
                  value={item.url}
                  onChange={(e) =>
                    handleSocialChange(
                      item.id,
                      "url",
                      e.target.value
                    )
                  }
                  placeholder="https://..."
                  className="w-full rounded-lg border border-[#26372d] bg-[#111915] px-3 py-3 text-sm text-white outline-none focus:border-[#01bb88]"
                />
              </div>

              <button
                type="button"
                onClick={() => removeSocialLink(item.id)}
                title="Remove social link"
                className="flex h-11 items-center justify-center rounded-lg border border-red-500/20 px-4 text-red-400 transition hover:bg-red-500/10"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* SEO Settings */

function SEOSection({ settings, handleChange }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-1 font-semibold">Search Engine Optimization</h3>
        <p className="text-sm text-gray-500">
          Manage how your portfolio appears in search results.
        </p>
      </div>

      <InputField
        label="SEO Title"
        name="seo_title"
        value={settings.seo_title}
        onChange={handleChange}
        placeholder="Your portfolio title"
        help="The title displayed in search engine results."
      />

      <TextareaField
        label="SEO Description"
        name="seo_description"
        value={settings.seo_description}
        onChange={handleChange}
        placeholder="Describe your website for search engines..."
        rows={5}
      />

      <TextareaField
        label="SEO Keywords"
        name="seo_keywords"
        value={settings.seo_keywords}
        onChange={handleChange}
        placeholder="web developer, graphic designer, portfolio..."
        rows={3}
        help="Separate keywords with commas."
      />

      {/* Search Preview */}
      <div>
        <p className="mb-3 text-sm font-medium text-gray-300">
          Search Result Preview
        </p>

        <div className="rounded-xl border border-[#26372d] bg-[#090D0B] p-5">
          <p className="mb-2 text-xs text-gray-500">
            Your Website
          </p>

          <h3 className="mb-1 text-lg text-blue-400">
            {settings.seo_title || "Your SEO title will appear here"}
          </h3>

          <p className="text-sm leading-6 text-gray-400">
            {settings.seo_description ||
              "Your SEO description will appear here."}
          </p>
        </div>
      </div>
    </div>
  );
}