import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
const prisma = new PrismaClient();

function createRandomUser() {
  return prisma.user.create({
    data: {
      name: faker.name.fullName(),
      email: faker.internet.email(),
      image: faker.image.avatar(),
      role: faker.helpers.arrayElement([
        "admin",
        "member",
        "member",
        "member",
        "member",
      ]),
    },
    select: { id: true },
  });
}

export default createRandomUser;
