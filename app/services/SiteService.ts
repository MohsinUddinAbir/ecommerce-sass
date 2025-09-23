import { ISiteSetting } from "@/types/PrismaTypes";
import apiClient from "./apiClient";

type UpdateFields = {
  feeWallet?: string;
  ownerWallet?: string;
  vaultWalletPK?: string;
  rewardWalletPK?: string;
  raffleWalletPK?: string;
};

type UpdateResponse = { settings: ISiteSetting; message: string };

class SettingsService {
  async getSiteSettings() {
    return apiClient.get<ISiteSetting>(`/dashboard/settings`);
  }

  async updateSiteSettings(data: UpdateFields) {
    return apiClient.post<UpdateResponse>(`/dashboard/settings`, data);
  }
}

const siteService = new SettingsService();

export default siteService;
