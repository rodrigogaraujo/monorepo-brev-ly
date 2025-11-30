import { getOriginalUrlByShortLink } from '@/app/functions/get-original-url-by-short-link'
import { env } from '@/env'
import { errorHandler } from '@/infra/http/error-handler'
import { healthCheckRoute } from '@/infra/http/routes/health/health-check'
import { createLinkRoute } from '@/infra/http/routes/links/create-link'
import { deleteLinkByIdRoute } from '@/infra/http/routes/links/delete-link-by-id'
import { exportLinksRoute } from '@/infra/http/routes/links/export-links'
import { getLinksRoute } from '@/infra/http/routes/links/get-links'
import { getOriginalUrlByShortLinkRoute } from '@/infra/http/routes/links/get-original-url-by-short-link'
import { increaseAccessCountLinkRoute } from '@/infra/http/routes/links/increase-count-link'
import { isLeft } from '@/infra/shared/either'
import { fastifyCors } from '@fastify/cors'
import { fastifySwagger } from '@fastify/swagger'
import scalarUI from '@scalar/fastify-api-reference'
import { fastify } from 'fastify'
import {
  type ZodTypeProvider,
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler(errorHandler)

app.register(fastifyCors, {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'Accept',
    'Origin',
    'X-Requested-With',
  ],
  credentials: false,
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Brev.ly API',
      description: 'A URL shortener API',
      version: '1.0.0',
    },
  },

  transform: jsonSchemaTransform,
})

app.get('/openapi.json', () => app.swagger())

app.register(scalarUI, {
  routePrefix: '/docs',
  configuration: {
    layout: 'modern',
    theme: 'elysiajs',
  },
})

app.register(healthCheckRoute)

app.register(createLinkRoute)
app.register(exportLinksRoute)
app.register(getLinksRoute)
app.register(increaseAccessCountLinkRoute)
app.register(deleteLinkByIdRoute)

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

app.register(getOriginalUrlByShortLinkRoute)

app.listen({ port: env.PORT, host: '0.0.0.0' }).then(() => {
  console.log(`HTTP server running on port ${env.PORT}!`)
})
