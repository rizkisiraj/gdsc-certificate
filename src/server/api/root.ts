import { createTRPCRouter } from "~/server/api/trpc";
import { exampleRouter } from "~/server/api/routers/example";
import { certificateRouter } from "./routers/certificate";
import { eventRouter } from "./routers/event";
import { memberRouter } from "./routers/member";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  example: exampleRouter,
  certificate: certificateRouter,
  event: eventRouter,
  member: memberRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
