import api from "./api";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  avatar?: string;
  favorites: string[];
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

const authService = {
  login: (data: LoginPayload) => api.post<AuthResponse>("/auth/login", data),
  register: (data: RegisterPayload) => api.post<AuthResponse>("/auth/register", data),
  getProfile: () => api.get<User>("/auth/me"),
  updateProfile: (data: Partial<User>) => api.put<User>("/auth/me", data),
};

export default authService;
