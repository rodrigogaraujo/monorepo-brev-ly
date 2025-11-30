import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { BadRequestError } from '@/infra/http/routes/_errors/bad-request-error'
import { type Either, makeRight } from '@/infra/shared/either'
import { z } from 'zod'

const createLinkInput = z.object({
  originalUrl: z.string().url().min(10).max(2048),
  shortUrl: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-zA-Z0-9_-]+$/, {
      message:
        'O link encurtado deve conter apenas letras, números, hífen e underscore.',
    })
    .transform(s => s.trim()),
})

type CreateLinkInput = z.input<typeof createLinkInput>

type CreateLinkOutput = {
  id: string
  originalUrl: string
  shortUrl: string
  accessCount: number
  createdAt: Date
}

export async function createLink(
  input: CreateLinkInput
): Promise<Either<BadRequestError, CreateLinkOutput>> {
  const { originalUrl, shortUrl } = createLinkInput.parse(input)

  const existingShortLink = await db.query.links.findFirst({
    where: (links, { eq }) => eq(links.shortUrl, shortUrl),
  })

  if (existingShortLink) {
    return {
      left: new BadRequestError(
        'O link encurtado já existe. Por favor, escolha outro!'
      ),
    }
  }

  const [link] = await db
    .insert(schema.links)
    .values({
      originalUrl,
      shortUrl,
    })
    .returning()

  return makeRight({
    id: link.id,
    originalUrl: link.originalUrl,
    shortUrl: link.shortUrl,
    accessCount: link.accessCount ?? 0,
    createdAt: link.createdAt,
  })
}
