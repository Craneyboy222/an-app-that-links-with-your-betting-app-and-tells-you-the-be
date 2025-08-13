/* User seed data */

import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.users.createMany({
    data: [
      {
        username: 'john_doe',
        password_hash: 'hashedpassword123',
        email: 'john@example.com'
      },
      {
        username: 'jane_doe',
        password_hash: 'hashedpassword456',
        email: 'jane@example.com'
      }
    ]
  });
}