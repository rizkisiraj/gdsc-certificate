import { z } from "zod";

import {
  createTRPCRouter,
  publicProcedure,
  protectedProcedure,
} from "~/server/api/trpc";

export const memberRouter = createTRPCRouter({
  getAll: publicProcedure
    .input(
      z.object({
        skip: z.number().optional().nullable(),
        take: z.number().default(5),
      })
    )
    .query(async ({ ctx, input }) => {
      const count = await ctx.prisma.user.count();

      const members = await ctx.prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        // where: { role: "member" },
        take: input?.take ?? undefined,
        skip: input?.skip ?? undefined,
        include: { _count: { select: { Certificates: true } } },
      });
      return { data: members, count: Math.ceil(count / input.take) };
    }),

  getAllIdAndName: publicProcedure.query(async ({ ctx }) => {
    return ctx.prisma.user.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    });
  }),

  getProfile: protectedProcedure.query(async ({ ctx }) => {
    const useres = await ctx.prisma.user.findFirstOrThrow({
      where: { id: ctx.session.user.id },
    });

    const count_cert = await ctx.prisma.certificate.count({
      where: { userId: { equals: ctx.session.user.id } },
    });

    const count_event = await ctx.prisma.event.count({
      where: { Certificates: { some: { userId: ctx.session.user.id } } },
    });

    return { data: useres, count_cert, count_event };
  }),

  getSecretMessage: protectedProcedure.mutation(() => {
    return "you can now see this secret message!";
  }),

  changeName: publicProcedure
    .input(
      z.object({
        newName: z.string(),
        userId: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.user.update({
        where: { id: input.userId },
        data: { name: input.newName },
      });
    }),
});
