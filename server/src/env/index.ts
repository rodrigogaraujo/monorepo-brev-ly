import { z } from 'zod'

const preprocessEnv = () => {
  const processed = { ...process.env }
  if (processed.S3_ENDPOINT === '') processed.S3_ENDPOINT = undefined
  if (processed.S3_BUCKET === '') processed.S3_BUCKET = undefined
  if (processed.S3_ACCESS_KEY_ID === '') processed.S3_ACCESS_KEY_ID = undefined
  if (processed.S3_SECRET_ACCESS_KEY === '')
    processed.S3_SECRET_ACCESS_KEY = undefined
  return processed
}

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  DATABASE_URL: z.string().url().startsWith('postgresql://'),

  S3_ENDPOINT: z.string().url().optional(),
  S3_BUCKET: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  S3_REGION: z.string().default('us-east-1'),

  APP_URL: z.string().url().default('http://localhost:5173'),
  API_URL: z.string().url().default('http://localhost:3333'),
})

export const env = envSchema.parse(preprocessEnv())
