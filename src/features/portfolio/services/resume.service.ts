import api from "@/lib/axios";

export const getResume = async () => {
  const res = await api.get("/resume");
  return res.data;
};

export const saveResume = async (resumeUrl: string) => {
  const res = await api.put("/resume", { resume: resumeUrl });
  return res.data;
};
