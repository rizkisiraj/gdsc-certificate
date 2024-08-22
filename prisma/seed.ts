import { PrismaClient } from "@prisma/client";
import createRandomcertificate from "./seeder/certificate.seed";
import createRandomEvent from "./seeder/event.seed";
import createRandomUser from "./seeder/user.seed";
const prisma = new PrismaClient();

async function main() {
  try {
    let event = await createRandomEvent();
    const users: string[] = [];

    for await (const user of [
      await createRandomUser(),
      await createRandomUser(),
      await createRandomUser(),
      await createRandomUser(),
      await createRandomUser(),
    ]) {
      await createRandomcertificate(event.id, user.id);
      users.push(user.id);
    }

    event = await createRandomEvent();
    for await (const id of users) {
      await createRandomcertificate(event.id, id);
    }

    event = await createRandomEvent();
    for await (const id of users) {
      await createRandomcertificate(event.id, id);
    }
  } catch (error) {
    console.error(error);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
