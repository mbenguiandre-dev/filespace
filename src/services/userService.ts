import api from "./api";
import type { User } from "../types/user";

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get<User>("/api/auth/me");

  return response.data;
};