import { getOriginalUrlByShortLink } from '@/app/functions/get-original-url-by-short-link'
import { increaseAccessCountLink } from '@/app/functions/increase-count-link'
import { isLeft } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const getOriginalUrlByShortLinkRoute: FastifyPluginAsyncZod =
  async app => {
    app.withTypeProvider<ZodTypeProvider>().get(
      '/:shortUrl',
      {
        schema: {
          summary: 'Redirect to original URL',
          description:
            'Redirect to the original URL and increment access counter.',
          tags: ['Redirect'],
          params: z.object({
            shortUrl: z.string(),
          }),
          response: {
            302: z.null().describe('Redirect'),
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

        await increaseAccessCountLink({ id })

        return reply.redirect(302, originalUrl)
      }
    )
  }
