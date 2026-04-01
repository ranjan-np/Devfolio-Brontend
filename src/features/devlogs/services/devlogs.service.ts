import api from "@/lib/axios";

export interface DevLogPayload {
  title: string;
  content: string;
  tags?: string[];
  published?: boolean;
}

export interface devLog extends DevLogPayload {
  _id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export const createDevLog = (data: DevLogPayload) =>
  api.post("/devlogs", data).then((res) => res.data);

export const getMyDevLogs = () => api.get("/devlogs").then((res) => res.data);

export const getDevLogById = (id: string) =>
  api.get(`/devlogs/${id}`).then((res) => res.data);

export const updateDevLog = (id: string, data: DevLogPayload) =>
  api.put(`/devlogs/${id}`, data).then((res) => res.data);

export const deleteDevLog = (id: string) =>
  api.delete(`/devlogs/${id}`).then((res) => res.data);
