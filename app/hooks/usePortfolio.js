"use client";

import { useQuery } from "@tanstack/react-query";
import { portfolioService } from "../services/portfolioService";

export function useProjects(params = {}) {
  return useQuery({
    queryKey: ["projects", params],
    queryFn: () => portfolioService.getProjects(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useProject(slug) {
  return useQuery({
    queryKey: ["project", slug],
    queryFn: () => portfolioService.getProject(slug),
    enabled: Boolean(slug),
  });
}

export function useSkills() {
  return useQuery({
    queryKey: ["skills"],
    queryFn: portfolioService.getSkills,
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: portfolioService.getServices,
  });
}

export function useExperience() {
  return useQuery({
    queryKey: ["experience"],
    queryFn: portfolioService.getExperience,
  });
}

export function useFAQs() {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: portfolioService.getFAQs,
  });
}

export function usePortfolioSettings() {
  return useQuery({
    queryKey: ["portfolio-settings"],
    queryFn: portfolioService.getSettings,
  });
}