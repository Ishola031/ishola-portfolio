
import axios from "axios";

const portfolioApi = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/portfolio/`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const portfolioService = {
  getProjects: async (params = {}) => {
    const { data } = await portfolioApi.get("projects/", { params });
    return data;
  },

  getProject: async (slug) => {
    const { data } = await portfolioApi.get(`projects/${slug}/`);
    return data;
  },

  getSkills: async () => {
    const { data } = await portfolioApi.get("technologies/");
    return data.results ?? data;
  },

  getServices: async () => {
    const { data } = await portfolioApi.get("services/");
    return data.results ?? data;
  },

  getExperience: async () => {
    const { data } = await portfolioApi.get("experience/");
    return data.results ?? data;
  },

  getFAQs: async () => {
    const { data } = await portfolioApi.get("faqs/");
    return data.results ?? data;
  },

  getSettings: async () => {
    const { data } = await portfolioApi.get("settings/");
    return data;
  },
};
