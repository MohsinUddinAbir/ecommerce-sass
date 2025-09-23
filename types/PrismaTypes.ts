import type { User } from "@/app/generated/prisma";

// export interface ISiteSetting extends SiteSetting {}

export interface IUser extends User {}

// export interface ILab extends Lab {}

// export interface IUserLab extends UserLab {
//   lab: ILab;
//   user: IUser;
//   experiments: IExperiment[];
// }

// export interface IUserScore extends UserScore {
//   user: IUser;
// }

// export interface ITransaction extends Transaction {
//   userLab: IUserLab;
// }

// export interface IExperiment extends Experiment {
//   userLab: IUserLab;
//   specialEvent?: ISpecialEvent;
// }

// export interface ISpecialEvent extends SpecialEvent {
//   experiments: IExperiment[];
// }
