import api from "@/lib/axios";

export const getSkills = async () => {
  const res = await api.get("/skills");
  return res.data;
};

export const saveSkills = async (skills: string[]) => {
  const res = await api.put("/skills", { skills });
  return res.data;
};
