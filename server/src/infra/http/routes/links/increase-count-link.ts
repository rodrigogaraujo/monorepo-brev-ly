import { increaseAccessCountLink } from '@/app/functions/increase-count-link'
import { isLeft } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const increaseAccessCountLinkRoute: FastifyPluginAsyncZod =
  async app => {
    app.withTypeProvider<ZodTypeProvider>().post(
      '/links/:id/count',
      {
        schema: {
          summary: 'Increase access count of a link',
          description: 'Increment the access counter for a link by its ID.',
          tags: ['Links'],
          params: z.object({
            id: z.string(),
          }),
          response: {
            200: z
              .object({
                accessCount: z.number(),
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
        const { id } = request.params

        const result = await increaseAccessCountLink({ id })

        if (isLeft(result)) {
          throw result.left
        }

        const { accessCount } = result.right

        return reply.status(200).send({ accessCount })
      }
    )
  }
