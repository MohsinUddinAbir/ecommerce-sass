import { IPaginate } from "@/types";
import apiClient from "./apiClient";
import { IUser } from "@/types/PrismaTypes";
import { UserRoles } from "~/prisma/generated";

type UpdateFields = {
  name: string;
  bio?: string;
};

type UpdateRoleFields = {
  role: UserRoles;
};

type MessageResponse = { message: string };

class UserService {
  async getUsers(params?: any) {
    return apiClient.get<IPaginate<IUser>>(`/dashboard/users`, { params: params });
  }

  async getUser(id: string) {
    return apiClient.get<IUser>(`/dashboard/users/${id}`);
  }

  async updateUser(id: string, data: UpdateFields) {
    return apiClient.post<MessageResponse>(`/dashboard/users/${id}/update`, data);
  }

  async updateUserRole(id: string, data: UpdateRoleFields) {
    return apiClient.post<MessageResponse>(`/dashboard/users/${id}/update-role`, data);
  }

  async blockUser(id: string) {
    return apiClient.post<MessageResponse>(`/dashboard/users/${id}/block`);
  }

  async unblockUser(id: string) {
    return apiClient.post<MessageResponse>(`/dashboard/users/${id}/unblock`);
  }

  async deleteUser(id: string) {
    return apiClient.post<MessageResponse>(`/dashboard/users/${id}/delete `);
  }
}

const userService = new UserService();

export default userService;
