import { prisma } from "../config/db";

export const UserService = {
  getAll: () => prisma.user.findMany(),

  getById: (id: number) =>
    prisma.user.findUnique({ where: { id } }),

  create: (data: { name: string; email: string }) =>
    prisma.user.create({ data }),
};
