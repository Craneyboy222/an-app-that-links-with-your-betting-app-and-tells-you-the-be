import prisma from '../lib/database';

export const createUser = async (username: string, passwordHash: string, email: string) => {
  return await prisma.user.create({
    data: {
      username,
      passwordHash,
      email,
    },
  });
};

export const getUserByUsername = async (username: string) => {
  return await prisma.user.findUnique({
    where: {
      username,
    },
  });
};
