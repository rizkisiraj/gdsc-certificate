import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
const prisma = new PrismaClient();

function createRandomcertificate(eventId: string, userId: string) {
  return prisma.certificate.create({
    data: {
      eventId: eventId,
      userId: userId,
      name: faker.lorem.lines(1),
      link: faker.image.cats(),
      validUntil: faker.date.future(3),
    },
  });
}

export default createRandomcertificate;
