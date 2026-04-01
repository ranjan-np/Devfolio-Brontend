import api from "@/lib/axios";

export const register = (email: string,username: string, password: string) => {
  const data = { email, username, password };
  return api.post("/auth/register", data);
};

export const login = (email: string, password: string) => {
  const data = { email, password };
  return api.post("/auth/login", data);
};
