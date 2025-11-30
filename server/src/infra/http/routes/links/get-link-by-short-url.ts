import { getOriginalUrlByShortLink } from '@/app/functions/get-original-url-by-short-link'
import { isLeft } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const getLinkByShortUrlRoute: FastifyPluginAsyncZod = async app => {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/links/:shortUrl',
    {
      schema: {
        summary: 'Get link by short URL',
        description: 'Get link information by its short URL identifier.',
        tags: ['Links'],
        params: z.object({
          shortUrl: z.string(),
        }),
        response: {
          200: z
            .object({
              id: z.string(),
              originalUrl: z.string(),
            })
            .describe('OK'),
          404: z
            .object({
              message: z.string(),
            })
            .describe('NOT FOUND'),
        },
      },
    },
    async (request, reply) => {
      const { shortUrl } = request.params

      const result = await getOriginalUrlByShortLink({ shortUrl })

      if (isLeft(result)) {
        throw result.left
      }

      const { id, originalUrl } = result.right

      return reply.status(200).send({ id, originalUrl })
    }
  )
}
