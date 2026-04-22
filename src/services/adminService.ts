import api from "./api";
import type { User } from "./authService";
import type { PropertyData } from "./propertyService";

export interface DashboardStats {
  totalUsers: number;
  totalProperties: number;
  totalInquiries: number;
  pendingApprovals: number;
}

const adminService = {
  getStats: () => api.get<DashboardStats>("/admin/stats"),
  getUsers: () => api.get<User[]>("/admin/users"),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),
  getAllProperties: () => api.get<PropertyData[]>("/admin/properties"),
};

export default adminService;
