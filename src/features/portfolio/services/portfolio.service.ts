import api from "@/lib/axios";

export const getPortfolioProfile = async () => {
  const res = await api.get("/profile");
  return res.data;
};

export const savePortfolioProfile = async (data: any) => {
  const res = await api.put("/profile", data);
  return res.data;
};