import { z } from "zod";

import {
  createTRPCRouter,
  publicProcedure,
  protectedProcedure,
} from "~/server/api/trpc";

export const eventRouter = createTRPCRouter({
  getAll: publicProcedure
    .input(
      z.object({
        skip: z.number().optional().nullable(),
        take: z.number().default(5),
      })
    )
    .query(async ({ ctx, input }) => {
      const count = await ctx.prisma.event.count();

      const data = await ctx.prisma.event.findMany({
        orderBy: { createdAt: "desc" },
        take: input?.take ?? undefined,
        skip: input?.skip ?? undefined,
        include: { _count: { select: { Certificates: true } } },
      });

      return { data, count: Math.ceil(count / input.take) };
    }),

  getAllIdAndName: publicProcedure.query(async ({ ctx, input }) => {
    return ctx.prisma.event.findMany({
      select: { id: true, name: true },
      orderBy: { createdAt: "desc" },
    });
  }),

  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ ctx, input }) => {
      return ctx.prisma.event.findFirstOrThrow({
        where: { id: input.id },
        include: { _count: { select: { Certificates: true } } },
      });
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        description: z.string(),
        location: z.string(),
        time: z.string(),
      })
    )
    .mutation(({ ctx, input }) => {
      return ctx.prisma.event.create({
        data: {
          name: input.name,
          description: input.description,
          location: input.location,
          time: new Date(input.time),
        },
      });
    }),

  toggleClaim: protectedProcedure
    .input(
      z.object({
        id: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const e = await ctx.prisma.event.findFirstOrThrow({
          where: { id: input.id },
        });
        return ctx.prisma.event.update({
          where: { id: input.id },
          data: { isClaimEnable: !e.isClaimEnable },
        });
      } catch (error) {}
    }),
});
