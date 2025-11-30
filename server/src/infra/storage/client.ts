import { env } from '@/env'
import { S3Client } from '@aws-sdk/client-s3'

export const s3Client =
  env.S3_ENDPOINT &&
  env.S3_ENDPOINT !== '' &&
  env.S3_ACCESS_KEY_ID &&
  env.S3_ACCESS_KEY_ID !== '' &&
  env.S3_SECRET_ACCESS_KEY &&
  env.S3_SECRET_ACCESS_KEY !== ''
    ? new S3Client({
        region: env.S3_REGION,
        endpoint: env.S3_ENDPOINT,
        credentials: {
          accessKeyId: env.S3_ACCESS_KEY_ID,
          secretAccessKey: env.S3_SECRET_ACCESS_KEY,
        },
      })
    : null

export const r2 = s3Client
