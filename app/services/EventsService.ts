import { ISpecialEvent } from "@/types/PrismaTypes";
import apiClient from "./apiClient";
import { IPaginate } from "@/types";

class EventsService {
  getEvents = async (params: any) => {
    return apiClient.get<IPaginate<ISpecialEvent>>(`/dashboard/events`, { params });
  };

  getEvent = async (id: string) => {
    return apiClient.get<ISpecialEvent>(`/dashboard/events/${id}`);
  };

  createEvent = async (data: FormData) => {
    return apiClient.post<{ event: ISpecialEvent; message: string }>(`/dashboard/events/create`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  };

  updateEvent = async (id: string, data: FormData) => {
    return apiClient.post<{ event: ISpecialEvent; message: string }>(`/dashboard/events/${id}/update`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  };

  deleteEvent = async (id: string) => {
    return apiClient.post<{ event: ISpecialEvent; message: string }>(`/dashboard/events/${id}/delete`);
  };
}

const eventsService = new EventsService();

export default eventsService;
