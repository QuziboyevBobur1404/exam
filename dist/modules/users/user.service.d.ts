import { User } from "../../database/models/user.model.js";
export declare const getAllUsers: () => Promise<User[]>;
export declare const changeRole: (id: number, role: string) => Promise<any>;
