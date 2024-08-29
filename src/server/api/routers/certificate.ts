import { z } from "zod";

import {
  createTRPCRouter,
  publicProcedure,
  protectedProcedure,
} from "~/server/api/trpc";

export const certificateRouter = createTRPCRouter({
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ ctx, input }) => {
      return ctx.prisma.certificate.findFirstOrThrow({
        where: { id: input.id },
        include: { User: true, Event: true },
      });
    }),

  getAll: publicProcedure
    .input(
      z.object({
        skip: z.number().optional().nullable(),
        take: z.number().default(5),
      })
    )
    .query(async ({ ctx, input }) => {
      try {
        const count = await ctx.prisma.certificate.count();

        const certificates = await ctx.prisma.certificate.findMany({
          orderBy: { createdAt: "desc" },
          take: input?.take ?? undefined,
          skip: input?.skip ?? undefined,
          include: {
            User: { select: { name: true } },
            Event: { select: { name: true } },
          },
        });

        return {
          data: certificates,
          count: Math.ceil(count / input?.take),
        };
      } catch (error) {
        throw error;
      }
    }),

  getOwnCertificate: protectedProcedure
    .input(
      z.object({
        skip: z.number().optional().nullable(),
        take: z.number().default(5),
      })
    )
    .query(async ({ ctx, input }) => {
      const count = await ctx.prisma.certificate.count({
        where: { userId: ctx.session.user.id },
      });

      const data = await ctx.prisma.certificate.findMany({
        where: { userId: ctx.session.user.id },
        orderBy: { createdAt: "desc" },
        include: { User: true, Event: true },

        take: input?.take ?? undefined,
        skip: input?.skip ?? undefined,
      });

      return {
        data,
        count: Math.ceil(count / input?.take),
      };
    }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        eventId: z.string(),
        userId: z.array(z.string().nullable()),
        validUntil: z.string().optional().nullable(),
        pdfLink: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const data = input.userId.map((id) => ({
        name: input.name,
        eventId: input.eventId,
        userId: id == "unknown" ? null : id,
        validUntil: input.validUntil ? new Date(input.validUntil ?? "") : null,
        pdflink: input.pdfLink
      }));

      return ctx.prisma.certificate.createMany({
        data: data,
      });
    }),

  claimCert: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        eventId: z.string(),
        userId: z.string(),
        validUntil: z.date().optional().nullable(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const existingCertificate = await ctx.prisma.certificate.findFirst({
        where: {
          id: input.id,
          userId: input.userId,
        },
      });

      if (existingCertificate) {
        throw new Error("Sertifikat sudah diklaim oleh pengguna ini.");
      }

      return ctx.prisma.certificate.upsert({
        where: {
          id: input.id,
        },
        update: {
          name: input.name,
          validUntil: input.validUntil,
          eventId: input.eventId,
          userId: input.userId,
        },
        create: {
          id: input.id,
          name: input.name,
          validUntil: input.validUntil,
          eventId: input.eventId,
          userId: input.userId,
        },
      });
    }),

  editCert: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        eventId: z.string(),
        userId: z.string().nullable(),
        validUntil: z.string().optional().nullable(),
        pdfLink: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.certificate.update({
        where: {
          id: input.id
        },
        data: {
          name: input.name,
          eventId: input.eventId,
          userId: input.userId,
          validUntil: input.validUntil ? new Date(input.validUntil ?? "") : null,
          pdflink: input.pdfLink
        }
      })
    }),

  checkCertByUserIdAndCertificateId: protectedProcedure
    .input(
      z.object({
        certificateId: z.string(),
        userId: z.string(),
      })
    )
    .query(async ({ ctx, input }) => {
      return ctx.prisma.certificate.findFirst({
        where: {
          id: input.certificateId,
          userId: input.userId,
        },
      });
    }),
});
