import { createLink } from '@/app/functions/create-link'
import { isLeft } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const createLinkRoute: FastifyPluginAsyncZod = async app => {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/links',
    {
      schema: {
        summary: 'Create a link',
        description: 'Create a shortened link',
        tags: ['Links'],
        body: z.object({
          originalUrl: z.string().url(),
          shortUrl: z.string().regex(/^[a-zA-Z0-9_-]+$/, {
            message:
              'O shortUrl deve conter apenas letras, números, hífen e underscore.',
          }),
        }),
        response: {
          201: z
            .object({
              id: z.string(),
              originalUrl: z.string(),
              shortUrl: z.string(),
              accessCount: z.number(),
              createdAt: z.string(),
            })
            .describe('CREATED'),
          400: z
            .object({
              message: z.string(),
            })
            .describe('BAD_REQUEST'),
        },
      },
    },
    async (request, reply) => {
      const { originalUrl, shortUrl } = request.body

      const result = await createLink({ originalUrl, shortUrl })

      if (isLeft(result)) {
        throw result.left
      }

      const link = result.right

      return reply.status(201).send({
        id: link.id,
        originalUrl: link.originalUrl,
        shortUrl: link.shortUrl,
        accessCount: link.accessCount,
        createdAt: link.createdAt.toISOString(),
      })
    }
  )
}
