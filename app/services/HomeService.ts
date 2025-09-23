import { TAnalysis } from "@/types";
import apiClient from "./apiClient";

class HomeService {
  async getAnalysis() {
    return apiClient.get<TAnalysis>(`/dashboard/home`);
  }
}

const homeService = new HomeService();

export default homeService;
