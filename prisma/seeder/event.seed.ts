import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
const prisma = new PrismaClient();

function createRandomEvent() {
  return prisma.event.create({
    data: {
      name: faker.lorem.lines(),
      description: faker.lorem.paragraph(),
      location: faker.address.cityName(),
      time: faker.date.future(),
      isClaimEnable: false,
    },
    select: { id: true },
  });
}

export default createRandomEvent;
