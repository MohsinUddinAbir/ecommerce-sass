import { IUser } from "./PrismaTypes";

export interface IPaginate<T> {
  items: Array<T>;
  total: number;
}

export interface ISession {
  user: IUser;
  token: string;
}

export type TAnalysis = {
  totalUsers: number;
  activeUsers: number;
  totalExperiments: number;
  runningExperiments: number;
  totalLabUnlocks: number;
  labUnlocksThisMonths: number;
  totalLabUpdates: number;
  labUpdatesThisMonths: number;
};
