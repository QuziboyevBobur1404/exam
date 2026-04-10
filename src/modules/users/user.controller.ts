import { Response } from "express";
import * as UserService from "./user.service.js";

export const getUsers = async (_: any, res: Response) => {
  try {
    const users = await UserService.getAllUsers();
    res.json(users);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateRole = async (req: any, res: Response) => {
  try {
    const user = await UserService.changeRole(+req.params.id, req.body.role);
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
