import api from "@/lib/axios";

export interface SnippetPayload {
  title: string;
  description: string;
  language: string;
  code: string;
  tags: string[];
}

export interface Snippet extends SnippetPayload {
  _id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export const createSnippet = (data: SnippetPayload) =>
  api.post("/snippets", data).then((res) => res.data);

export const getMySnippets = () => api.get("/snippets").then((res) => res.data);

export const getSnippetById = (id: string) =>
  api.get(`/snippets/${id}`).then((res) => res.data);

export const updateSnippet = (id: string, data: Partial<SnippetPayload>) =>
  api.put(`/snippets/${id}`, data).then((res) => res.data);

export const deleteSnippet = (id: string) =>
  api.delete(`/snippets/${id}`).then((res) => res.data);
