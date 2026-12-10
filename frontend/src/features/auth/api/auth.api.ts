import api from "../../../lib/api";
import { getToken } from "../../../lib/auth.storage";
import type {
  LoginRequest,
  LoginResponse,
} from "../types/auth.types";

// Attach JWT automatically to protected API requests.
api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>("/auth/login", data);
    return response.data;
  },
};
