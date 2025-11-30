import { randomUUID } from 'node:crypto'
import { basename, extname } from 'node:path'
import { Readable } from 'node:stream'
import { env } from '@/env'
import { r2 } from '@/infra/storage/client'
import { Upload } from '@aws-sdk/lib-storage'
import { z } from 'zod'

const uploadFileToStorageInput = z.object({
  folder: z.string().default('reports'),
  fileName: z.string(),
  contentType: z.string(),
  contentStream: z.instanceof(Readable),
})

type UploadFileToStorageInput = z.input<typeof uploadFileToStorageInput>

export async function uploadFileToStorage(input: UploadFileToStorageInput) {
  if (
    !r2 ||
    !env.S3_BUCKET ||
    env.S3_BUCKET === '' ||
    !env.S3_ENDPOINT ||
    env.S3_ENDPOINT === ''
  ) {
    throw new Error(
      'S3 storage is not configured. Please set S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY_ID, and S3_SECRET_ACCESS_KEY environment variables.'
    )
  }

  const { folder, fileName, contentType, contentStream } =
    uploadFileToStorageInput.parse(input)

  const fileExtension = extname(fileName)
  const fileNameWithoutExtension = basename(fileName)
  const sanitizedFileName = fileNameWithoutExtension.replace(
    /[^a-zA-Z0-9]/g,
    ''
  )
  const sanitizedFileNameWithExtension = sanitizedFileName.concat(fileExtension)
  const uniqueFileName = `${folder}/${randomUUID()}-${sanitizedFileNameWithExtension}`

  const upload = new Upload({
    client: r2,
    params: {
      Key: uniqueFileName,
      Bucket: env.S3_BUCKET,
      Body: contentStream,
      ContentType: contentType,
    },
  })

  await upload.done()

  const publicUrl = env.S3_ENDPOINT.replace(/\/$/, '')
  return {
    key: uniqueFileName,
    url: new URL(uniqueFileName, `${publicUrl}/${env.S3_BUCKET}`).toString(),
  }
}
