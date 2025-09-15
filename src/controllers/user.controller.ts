import { Request, Response } from "express";
import { UserService } from "../services/user.service";

export const UserController = {
  getUsers: async (req: Request, res: Response) => {
    const users = await UserService.getAll();
    res.json(users);
  },

  getUser: async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const user = await UserService.getById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  },

  createUser: async (req: Request, res: Response) => {
    const { name, email } = req.body;
    const user = await UserService.create({ name, email });
    res.status(201).json(user);
  },
};
