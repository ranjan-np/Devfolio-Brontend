import api from "@/lib/axios";

export const getDevLogsCount = () =>
  api.get("/devlogs").then((res) => res.data.length);

export const getRecentDevLogs = (limit = 5) =>
  api.get("/devlogs").then((res) => res.data.slice(0, limit));

export const getSnippetsCount = () =>
  api.get("/snippets").then((res) => res.data.length);

export const getRecentSnippets = (limit = 5) =>
  api.get("/snippets").then((res) => res.data.slice(0, limit));

export const getDashboardProgress = () =>
  api.get("/progress").then((res) => res.data);
