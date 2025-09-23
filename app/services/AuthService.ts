import type { IUser } from "@/types/PrismaTypes";
import apiClient from "./apiClient";

class AuthService {
  nonce = async () => {
    return apiClient.get<string>("/auth/nonce");
  };
  login = async (data: any) => {
    return apiClient.post<{ token: string; user: IUser }>("/dashboard/login", data);
  };

  refresh = async () => {
    return apiClient.post<{ token: string; user: IUser }>("/auth/refresh");
  };

  updateUser = async (id: string, data: FormData) => {
    return apiClient.post<{ user: IUser; message: string }>(`/dashboard/users/${id}/update`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  };
}

const authService = new AuthService();

export default authService;
