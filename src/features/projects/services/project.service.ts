import api from "@/lib/axios";

export interface ProjectPayload {
  imgLink?: string;
  title: string;
  description: string;
  tags?: string[];
  githubLink?: string;
  liveProjectUrl?: string;
}

export const createProject = (data: ProjectPayload) =>
  api.post("/projects", data).then((res) => res.data);

export const getProjects = () => api.get("/projects").then((res) => res.data);

export const getProjectById = (id: string) =>
  api.get(`/projects/${id}`).then((res) => res.data);

export const updateProject = (id: string, data: Partial<ProjectPayload>) =>
  api.put(`/projects/${id}`, data).then((res) => res.data);

export const deleteProject = (id: string) =>
  api.delete(`/projects/${id}`).then((res) => res.data);
